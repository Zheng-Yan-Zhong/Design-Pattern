# Design Pattern

# Table of Contents

- [Design Pattern](#design-pattern)
- [Table of Contents](#table-of-contents)
  - [Essential Rules](#essential-rules)
  - [An Animal](#an-animal)
    - [Abstraction Class](#abstraction-class)
    - [Composition](#composition)
    - [Dependency Inversion Principle](#dependency-inversion-principle)
      - [Extracting Property](#extracting-property)
      - [Dependency Injection](#dependency-injection)
      - [Setter](#setter)
    - [SOLID Summary](#solid-summary)
      - [SRP](#srp)
      - [OCP](#ocp)
      - [LSP](#lsp)
      - [ISP](#isp)
      - [DIP](#dip)
  - [Observer Pattern](#observer-pattern)
    - [Story](#story)
    - [Summary](#summary)
  - [Factory Pattern](#factory-pattern)
  - [Final](#final)

## Essential Rules

- `組合(composition)`優於`繼承(extend)`
- `Subclass` 不應該從 `Superclass`(父類別 or 超類別)擁有不該有的行為
- 當該類別為抽象類別時，應當使用 `Abstract Class`，例如 `Animal(動物)` 或是 `Motor(自動機械)`
- `X is a ...` 應當用繼承，`X has a ...`應該用組合

[Back To Top ⬆️](#table-of-contents)

## An Animal

細節如下：

- 動物會移動
- 動物會進食
- 動物基本上有心臟

### Abstraction Class

首先，當思考到抽象類別的時候，應該想到該類別是否為真的實體(instance)。

舉個例子，你不會在日常生活中真的看到一個「動物」，也不會在日常生活中看到一個「商品」。

強制子類別必須實作動物的移動及進食

```typescript
abstract class Animal {
  constructor() {}
  abstract move(): void;
  abstract eat(): void;
}
export default Animal;
```

[Back To Top ⬆️](#table-of-contents)

### Composition

組合(composition)，將外部的類別實例化變成該類別的屬性(property)。

動物基本上有心臟，但回到 [Essential Rules](#essential-rules) 中，`Animal has a heart`，所以將心臟變成一個類別，並且在 Animal 中實例化。

```typescript
class Heart {}
```

將類別 `Heart` 實例化放到 `Animal` 的心臟屬性上

```typescript
abstract class Animal {
  heart: Heart;
  constructor() {
    this.heart = new Heart(); // 建立一個心臟的實體
  }
  abstract move(): void;
  abstract eat(): void;
}
```

[Back To Top ⬆️](#table-of-contents)

### Dependency Inversion Principle

依賴反轉原則，Dependency Inversion Principle(DIP)，避免高層次的類別依賴子類別太深，我們稱為高「耦合」。

舉個例子，在 [composition](#composition) 的例子上，動物類別透過組合擁有了心臟的屬性實體。但是，我們預設了心臟為自然產生的，並沒有並沒有思考到「人工」的可能性，後續要修改使用心臟的行為，會整個重寫

#### Extracting Property

```typescript
class Heart {}
```

變成介面，並且讓兩個類別去實作

```typescript
interface Heart {
  pump(): void;
}

class BiologicalHeart implements Heart {
  pump(): void {
    console.log("The heart is pumping.");
  }
}

class ArtificialHeart implements Heart {
  pump(): void {
    console.log("The heart is pumping.");
  }
}
```

#### Dependency Injection

Dependency Injection(依賴注入)，是一種透過參數的方式來達到解耦合的一種方式。

首先我們先透過 [Extracting Property](#extracting-property) 的例子來看，可以發現在 Animal 的類別中，你必須得知道 `ArtificialHeart` 和 `BiologicalHeart` 的存在，我們稱為「強組合」。

```typescript
abstract class Animal {
  protected heart: Heart;
  constructor() {
    this.heart = new ArtificialHeart(); // 建立一個心臟的實體
    // or
    this.heart = new BiologicalHeart(); // 建立一個心臟的實體
  }
  abstract move(): void;
  abstract eat(): void;
}
```

於是，我們可以透過參數的方式讓實作的時候透過參數來降低問題

```typescript
abstract class Animal {
  protected heart: Heart;
  constructor(heart: Heart) {
    this.heart = heart; //只要是實作 Heart 介面的類別都可以
  }
  abstract move(): void;
  abstract eat(): void;
}
```

最後實作 Class `Dog`

```typescript
class Dog extends Animal {
  constructor() {
    super(new BiologicalHeart()); //傳遞實例化後的心臟
  }
  // ...
}

class RobotDog extends Animal {
  constructor() {
    super(new ArtificialHeart()); //傳遞實例化後的心臟
  }
  // ...
}
```

既然屬性已經拆了，則繼續來看方法的地方。
我們只拆 `move`

```typescript
interface MoveBehavior {
  move(): void;
}

class WalkBehavior implements MoveBehavior {
  move(): void {}
}

class FlyBehavior implements MoveBehavior {
  move(): void {}
}
```

接著將 Animal 修改為

```typescript
abstract class Animal {
  protected heart: Heart;
  protected moveBehavior: MoveBehavior; // 增加了 moveBehavior
  constructor(heart: Heart, moveBehavior: MoveBehavior) {
    this.heart = heart;
    this.moveBehavior = moveBehavior; //只要是實作 MoveBehavior 介面的類別都可以)
  }
  abstract eat(): void;
}
```

接著修改 `Dog`，因為 `moveBehavior` 規定了 `move` 為統一方法，所以可以直接使用 interface `MoveBehavior` 中 `move` 方法

```typescript
class Dog extends Animal {
  constructor() {
    super(new BiologicalHeart(), new WalkBehavior());
  }

  move() {
    this.moveBehavior.move(); //介面 MoveBehavior 的規定方法
  }
  eat() {
    console.log("Dog is eating");
  }
}
```

#### Setter

接著，如果使用者希望在遊戲中，狗獲得超能力的話該怎麼辦？
在 Class `Animal` 設定一個方法 `setMoveBehavior`，讓所有繼承的子類別都可以修改

```typescript
abstract class Animal {
  protected heart: Heart;
  protected moveBehavior: MoveBehavior;
  constructor(heart: Heart, moveBehavior: MoveBehavior) {
    this.heart = heart;
    this.moveBehavior = moveBehavior;
  }
  abstract eat(): void;
  setMoveBehavior(behavior: MoveBehavior) {
    this.moveBehavior = behavior;
  }
}

class Dog extends Animal {
  constructor() {
    super(new BiologicalHeart(), new WalkBehavior());
  }

  move() {
    this.moveBehavior.move();
  }
  eat() {
    console.log("Dog is eating");
  }
}
```

修改為可飛行的狗

```typescript
const dog = new Dog();
dog.setMoveBehavior(new FlyBehavior());
```

最後的最後，既然我們定義了所有動物的 `moveBehavior` 跟 `setMoveBehavior`，我們可以將方法抽象到 superclass `Animal`

```typescript
abstract class Animal {
  protected heart: Heart;
  protected moveBehavior: MoveBehavior;
  constructor(heart: Heart, moveBehavior: MoveBehavior) {
    this.heart = heart;
    this.moveBehavior = moveBehavior;
  }
  abstract eat(): void;
  move(): void {
    this.moveBehavior.move(); // 加入此行
  }
  setMoveBehavior(behavior: MoveBehavior) {
    this.moveBehavior = behavior;
  }
}

class Dog extends Animal {
  constructor() {
    super(new BiologicalHeart(), new WalkBehavior());
  }

  // move() {
  //   this.moveBehavior.move();
  // } <---此段移除
  eat() {
    console.log("Dog is eating");
  }
}
```

![](./images/animal-uml.png)

> generated by `clssdiagram-ts`

[Back To Top ⬆️](#table-of-contents)

### SOLID Summary

#### SRP

單一職責原則 (Single Responsibility Principle)

將「心臟跳動」與「移動策略」從 Animal 抽離至獨立介面。

`低耦合：修改移動邏輯不會影響到心臟功能。`

#### OCP

開放封閉原則 (Open-Closed Principle)

當想讓狗會飛時，不需要去修改 Animal 類別的原始碼，`避免因為更新引入了 Bug 到原本沒問題的類別`，只需新增一個 FlyBehavior 並傳進去。
增加 FlyBehavior 或 ArtificialHeart 時，完全不需更動 Animal。

`易擴充：對擴展開放，對修改封閉。`

#### LSP

里氏替換原則 (Liskov Substitution Principle)

所有的 Animal 子類別（如 Dog）都能完美執行父類別定義的 move() 行為。

`穩定性：確保子類別可以 100% 替換父類別而不出錯。`

#### ISP

介面隔離原則 (Interface Segregation Principle)

Animal 僅依賴精簡的 MoveBehavior 介面，而非包含所有細節的大介面。
並沒有將 walk 跟 fly 寫成介面讓 Animal 使用，而是透過 `MoveBehavior` 去實現子類別應該要怎麼移動。

`隔離性：不強迫類別實作它不需要的方法。`

#### DIP

依賴反轉原則 (Dependency Inversion Principle)

Animal 透過 Constructor 注入 Heart 介面，而非在內部 new 出具體類別。

`依賴抽象：高層邏輯不依賴低層實作細節。`

[Back To Top ⬆️](#table-of-contents)

---

## Observer Pattern

- Observer - 監聽者，更新既有的資訊
- Subject - 主題，監聽者有新的資訊

### Story

某天有位工程師打算設立一間論壇網站給大學生使用，他思考了許久商業模式：

1. 要有熱門版
2. 用戶可以自行訂閱不同討論版
3. 訂閱可以被取消
4. 用戶要能夠及時更新資訊

根據以上的內容，我們可以推定以下：

1. 不只有一個看板
2. 各個看板要能夠獲得最新的資料

而我們需要建立一個 PlatformData 的物件，並且該物件的 postsChanged 會被呼叫，並且告知所有的看板有最新的資料

```typescript
class PlatformData {
  popularCategory: any;
  weatherCategory: any;
  travelCategory: any;
  posts: any[];
  constructor() {
    this.posts = [];
  }

  getPosts() {
    this.posts = [{ name: "A" }, { name: "B" }];
  }

  postsChanged() {
    this.getPosts();
    this.popularCategory.update(this.posts);
    this.weatherCategory.update(this.posts);
    this.travelCategory.update(this.posts);
  }
}
```

我們可以看到所有的看板都依賴 `postsChanged` 告知資料的更新，如果在未來有好幾個看板要增加，就必須回來修改這個方法。

既然這個資料為一對多，那我們可以把 category 都當成 observer 來看待

```typescript
abstract class Observer {
  id: string;
  constructor(id: string) {
    this.id = id;
  }
  abstract update(): void;
}

class PopularCategory extends Observer {
  update(posts: any) {}
}

class WeatherCategory extends Observer {
  update(posts: any) {}
}
class TravelCategory extends Observer {
  update(posts: any) {}
}
```

主體

```typescript
class PlatformData {
  observers: Observer[];
  posts: any[];
  constructor() {
    this.observers = [];
    this.posts = [];
  }

  addObserver(observer: Observer) {
    this.observers.push(observer);
  }

  removeObserver(observer: Observer) {
    const index = this.observers.findIndex((o) => o.id == observer.id);
    if (index === -1) {
      console.log("The observer is not found");
      return;
    }
    this.observers.splice(index, 1);
  }

  getPosts() {
    this.posts = [{ name: "A" }, { name: "B" }];
  }

  postsChanged() {
    this.getPosts();
    this.notifyObservers();
  }

  notifyObservers() {
    this.observers.forEach((observer) => {
      observer.update(this.posts);
    });
  }
  s;
}
```

### Summary

可以發現「觀察者模式」主要是關注點的分離：

- Advantage

1. 用戶每 5 分鐘去重新整理網頁看有沒有新貼文（浪費體力、訊息延遲）。
2. 用戶訂閱了通知，能夠即時的獲得最新資訊

- Disadvantage
  - 當某位用戶卡住時會造成其他用戶被拖延，則需要考慮非同步程式

[Back To Top ⬆️](#table-of-contents)

---

## Factory Pattern

工廠模式(Factory Pattern)是一種將關注點分離，並且解耦的一種方式

```typescript
class ComputerCompany {
  constructor() {}

  produce(type: string) {
    let product;
    if (type == "pro") {
      product = new Pro();
    } else if (type == "air") {
      product = new Air();
    } else if (type == "mini") {
      product = new Mini();
    } else {
      product = new Standard();
    }

    product.assemble();
    product.package();
    product.delivery();
    // ...
  }
}
```

我們可以看到，在 `produce` 中有太多的 if/else 判斷，如果某一天要新增或是刪除產品線，你都必須回來這個類別進行修改。

乍看之下只是把原本的 if 判斷抽離出去，但我們「封裝」了「規格」這件事，在類別 `ComputerCompany` 中，它只知道我要生產什麼類型的裝置，並且交付給我，我要繼續下面的流程。

```typescript
class ComputerFactory {
  constructor() {}
  produce() {
    if (type == "pro") {
      return new Pro();
    } else if (type == "air") {
      return new Air();
    } else if (type == "mini") {
      return new Mini();
    } else {
      return new Standard();
    }
  }
}

class ComputerCompany {
  computerFactory: ComputerFactory;

  constructor(computerFactory: ComputerFactory) {
    this.computerFactory = computerFactory;
  }

  produce(type: string) {
    const product = computerFactory.produce(type);
    product.assemble();
    product.package();
    product.delivery();
    // ...
  }
}

const ins = new ComputerCompany(ComputerFactory());
```

這時候公司突然說，為了不依賴單一供應商，所以我們將維持在北方的供應商，並且追加一個南方的供應商。

而北方則維持生產高階的產品，南方由於是新公司，我們將「省電版本」交給他們製造。

```typescript
interface ComputerFactory {
  produce(type: string): Product;
}

class NorthernSupplier implements ComputerFactory {
  constructor() {}

  produce(type: string) {
    if (type == "pro") {
      return new Pro();
    } else if (type == "air") {
      return new Air();
    } else if (type == "mini") {
      return new Mini();
    } else {
      return new Standard();
    }
  }
}

class SouthernSupplier implements ComputerFactory {
  constructor() {}

  produce(type: string) {
    if (type == "pro") {
      return new EcoPro();
    } else if (type == "air") {
      return new EcoAir();
    } else if (type == "mini") {
      return new EcoMini();
    } else {
      return new EcoStandard();
    }
  }
}
```

```typescript
class ComputerCompany {
  computerFactory: ComputerFactory;

  constructor(computerFactory: ComputerFactory) {
    this.computerFactory = computerFactory;
  }

  produce(type: string) {
    const product = this.computerFactory.produce(type);
    product.assemble();
    product.package();
    product.delivery();
    // ...
  }
}

const computerCompany = new ComputerCompany(new SouthernSupplier());
```

[Back To Top ⬆️](#table-of-contents)

---

## Final

其實根據 [Head First Design Pattern] 這本書有非常多的模式，這些模式是讓我們了解有哪些「情景」，但是本質上都是圍繞著 SOLID 的原則。只要遵循解耦、抽象、單一職責等等，你也能有自己的設計模式！

[Back To Top ⬆️](#table-of-contents)
