abstract class Observer {
  id: string;
  constructor(id: string) {
    this.id = id;
  }
  abstract update(post: any): void;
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

class PlatformData {
  protected observers: Observer[];
  protected posts: any[];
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
}
