export interface Heart {
  pump(): void;
}

export class BiologicalHeart implements Heart {
  pump(): void {
    console.log("The heart is pumping.");
  }
}

export class ArtificialHeart implements Heart {
  pump(): void {
    console.log("The heart is pumping.");
  }
}

export interface MoveBehavior {
  move(): void;
}

export class WalkBehavior implements MoveBehavior {
  move(): void {}
}

class FlyBehavior implements MoveBehavior {
  move(): void {}
}

export abstract class Animal {
  protected heart: Heart;
  protected moveBehavior: MoveBehavior;
  constructor(heart: Heart, moveBehavior: MoveBehavior) {
    this.heart = heart; //只要是實作 Heart 介面的類別都可以
    this.moveBehavior = moveBehavior; //只要是實作 MoveBehavior 介面的類別都可以
  }
  abstract eat(): void;
  setMoveBehavior(behavior: MoveBehavior) {
    this.moveBehavior = behavior;
  }
}

export class Dog extends Animal {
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
