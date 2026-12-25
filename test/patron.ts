// Producto final
class Burger {
  constructor(public cheese: boolean, public bacon: boolean) {}
}

// Builder que construye el objeto paso a paso
class BurgerBuilder {
  private cheese = false;
  private bacon = false;

  addCheese() { this.cheese = true; return this; }  // Paso opcional
  addBacon() { this.bacon = true; return this; }    // Paso opcional

  build() {
    return new Burger(this.cheese, this.bacon);     // Devuelve el objeto final
  }
}

// Cliente usa el builder de forma fluida
const myBurger = new BurgerBuilder()
  .addCheese()
  .addBacon()
  .build();

