interface ComputerFactory {
  produce(type: string): void;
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
