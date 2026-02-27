export class Customer {
  _id: string;
  _name: string;
  _address: string = "";
  _active: boolean = true;

  constructor(id: string, name: string) {
    this._id = id;
    this._name = name;
  }

  get name(): string {
    return this._name;
  }

  changeName(name: string): void {
    this._name = name;
  }

  activate(): void {
    this._active = true;
  }

  deactivate(): void {
    this._active = false;
  }
}
