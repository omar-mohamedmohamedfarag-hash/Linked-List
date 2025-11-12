class Node<T> {
  private data: T;
  private nextNode: Node<T> | null = null;
  private prevNode: Node<T> | null = null;
  
  constructor(data: T) {
    this.data = data;
  }
  
  get value(): T {
    return this.data;
  }
  set value(data: T): void {
    this.data = data;
  }
  
  get next(): Node<T> | null {
    return this.nextNode;
  }
  set next(node: Node<T>): void {
    this.nextNode = node;
  }
  
  get prev(): Node<T> | null {
    return this.prevNode;
  }
  set prev(node: Node<T>): void {
    this.prevNode = node;
  }
}

class LinkedList<T> {
  private head: Node<T> | null = null;
  private tail: Node<T> | null = null;
  private size = 0;
  
  *[Symbol.iterator](): Iterator<T> {
    let curr = this.head;
    while(curr) {
      yield curr.value;
      curr = curr.next;
    }
  }
  
  //Core Methods
  
  unshift(data: T): void {
    const newNode = new Node(data);
    
    if(!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head.prev = newNode;
      this.head = newNode;
    }
    this.size += 1;
  }
  
  push(data: T): void {
    const newNode = new Node(data);
    
    if(!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.prev = this.tail;
      this.tail.next = newNode;
      this.tail = newNode;
    }
    this.size += 1;
  }
  
  shift(): void | Error() {
    if(!this.head) throw new Error("You Cannot Remove From an Empty List.");
    else if(!this.head.next) {
      this.head = this.tail = null;
    }
    else {
      this.head = this.head.next;
      this.head.prev = null;
    }
    this.size -= 1;
  }
  
  pop(): void | Error() {
    if(!this.head) throw new Error("You Cannot Remove From an Empty List.");
    else if(!this.head.next) {
      this.head = this.tail = null;
    }
    else {
      this.tail = this.tail.prev;
      this.tail.next = null;
    }
    this.size -= 1;
  }
  
  remove(data): void | Error() {
    if(!this.head) throw new Error("You Cannot Remove From an Empty List.");
    let curr = null;
    this.forEach(Node => {
      if(Node.value === data) {
        curr = Node;
        return;
      }
    })
    
    if(curr === null) throw new Error("Node Not Found.");
    else if(this.size === 1) {
      return this.pop();
    }
    else return this.isolate(curr);
  }
  
  private isolate(node: Node<T>): void {
    if(this.size === 1) return this.pop();
    
    else if(this.size === 2) {
      if(node === this.head) return this.shift();
      else if(node === this.tail) return this.pop();
    }
    
    else {
      node.prev.next = node.next;
      node.next.prev = node.prev;
      this.size -= 1;
    }
  }
  
  //Utility Methods
  isEmpty(): boolean return this.size === 0 ? true : false;
  
  size(): number return this.size;
  
  getAt(index): T | Error() {
    if(!this.head) throw new Error("This List Is Empty.");
    if(index > this.size || index < 0) throw new Error("Index Out Of Bounds.");
    
    let curr = this.head;
    for(let i = 0; i < index; i++) {
      curr = curr.next;
    }
    
    return curr.value;
  }
  
  indexOf(data: T): number | Error() {
    if(!this.head) throw new Error("Listing is empty.");
    
    let curr = this.head;
    let count = 0;
    
    while(curr) {
      if(curr.value === data) return count;
      curr = curr.next;
      count += 1;
    }
    
    return -1;
  }
  
  contains(data: T): boolean {
    if(!this.head) return false;
    
    let curr = this.head;
    while(curr) {
      if(curr.value === data) return true;
      curr = curr.next;
    }
    
    return false;
  }
  
  //Optional / Extended Methods
  
  insertAt(data: T, index: number): void | Error() {
    if(index < 0 || this.size < index) throw new Error("Index Out Of Bounds");
    if(this.size === index) return this.push(data);
    if(index === 0) return this.unshift(data);
    
    let newNode = new Node(data);
    let curr = this.head;
    
    for(let i = 0; i <= index; i++) {
      curr = curr.next;
    }
    
    newNode.next = curr;
    newNode.prev = curr.prev;
    curr.prev.next = newNode;
    curr.prev = newNode;
    this.size++;
  }
  
  removeAt(index: number): void | Error() {
    if(index < 0 || this.size - 1 < index) throw new Error("Index Out Of Bounds");
    if(this.size - 1 === index) return this.pop(data);
    if(index === 0) return this.shift(data);
    
    let curr = this.head;
    
    for(let i = 0; i < index; i++) {
      curr = curr.next;
    }
    
    return this.isolate(curr);
  }
  
  clear(): void {
    this.head = this.tail = null;
    this.size = 0;
  }
  
  toArray(): Array<T> {
    if(!this.head) return [];
    let result = [];
    let curr = this.head;
    
    while(curr) {
      result.push(curr.value);
      curr = curr.next;
    }
    
    return result;
  }
  
  reverse(): void {
    if(!this.head) return;
    
    let curr = this.tail;
    
    while(curr) {
      let temp = curr.prev;
      curr.prev = curr.next;
      curr.next = temp;
      
      curr = curr.prev;
    }
    
    let temp = this.head;
    this.head = this.tail;
    this.tail = temp;
  }
  
  //Advanced / Diagnostic Methods
  isCycle(): boolean {
    if(!this.head) return false;
    
    let fast = this.head;
    let slow = this.head;
    
    while(fast.next && fast.next.next) {
      fast = fast.next.next;
      slow = slow.next;
      
      if(fast === slow) return true;
    }
    return false;
  }
  
  clone(): LinkedList<T> {
    const newList = new LinkedList<T>();
    if(this.head) {
      let curr = this.head;
      while(curr) {
        newList.push(curr.value);
        curr = curr.next;
      }
    }
    return newList;
  }
  
  equals(list: LinkedList<T>): boolean {
    if(this.size !== list.size) return false;
    let curr1 = this.head;
    let curr2 = list.head;
    
    while(curr1) {
      if(curr1.value !== curr2.value) return false;
      curr1 = curr1.next;
      curr2 = curr2.next;
    }
    
    return true;
  }
  
}



