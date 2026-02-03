class Node {
 constructor(key, value) {
    this.key = key;
    this.value = value;
    this.next = null;
 }
}

class HashMap {
    constructor() {
        this.buckets = new Array(16);
        this.capacity = 16;
        this.loadFactor = 0.75;
        this.size = 0;
    }
    hash(key) {
        let hash = 0;

        const primeNumber = 31;
        for(let i =0; i < key.length; i++) {
 hash = (hash * primeNumber + key.charCodeAt(i)) % this.capacity;
        }
        return hash;
    }

    resize() {
        const oldBuckets = this.buckets;
        this.capacity *= 2;
        this.buckets = new Array(this.capacity);
        this.size = 0;
        
        // Rehash all existing entries
        for(let i = 0; i < oldBuckets.length; i++) {
            let current = oldBuckets[i];
            while(current !== null && current !== undefined) {
                this.set(current.key, current.value);
                current = current.next;
            }
        }
    }

   set(key, value) {
    const index = this.hash(key);

    if(index < 0 || index >= this.capacity) {
        throw new Error("Trying to access an index out of bounds");
    }

    // Handle empty bucket
    if(this.buckets[index] === undefined) {
        // Check if we need to resize BEFORE adding new item
        if((this.size + 1) / this.capacity > this.loadFactor) {
            this.resize();
            // Recalculate index after resize since capacity changed
            return this.set(key, value);
        }
        this.buckets[index] = new Node(key, value);
        this.size++;
        return;
    }

    // Check for existing key (update case)
    let current = this.buckets[index];
    let prev = null;

    while(current !== null && current !== undefined) {
        if(current.key === key) {
            current.value = value;  // Update existing - no resize needed!
            return;
        }
        prev = current;
        current = current.next;
    }

    // Adding new node to chain - check resize
    if((this.size + 1) / this.capacity > this.loadFactor) {
        this.resize();
        // Recalculate index after resize since capacity changed
        return this.set(key, value);
    }

    prev.next = new Node(key, value);
    this.size++;
}
get(key) {
    const index = this.hash(key);

    if(index < 0 || index >= this.capacity) {
        throw new Error("Trying to access an index out of bounds");
    }


    const bucket = this.buckets[index];

    if(bucket === undefined || bucket === null) 
        return null;
    



 let current = bucket;

 while(current !== null) {
if(current.key === key) {
    return current.value;
}
current = current.next;
 }
 return null;
}

has(key) {
    return this.get(key) !== null;
}
remove(key) {
  const index = this.hash(key);

  if (index < 0 || index >= this.capacity) {
    throw new Error("Trying to access an index out of bounds");
  }

  let current = this.buckets[index];

  if (current === undefined || current === null) {
    return false;
  }

  // Remove HEAD node
  if (current.key === key) {
    this.buckets[index] = current.next;
    this.size--;
    return true;
  }

  // Remove from middle/end
  while (current.next !== null) {
    if (current.next.key === key) {
      current.next = current.next.next;
      this.size--;
      return true;
    }
    current = current.next;
  }

  return false;
}
length() {
    return this.size;
}
clear() {
    this.buckets = new Array(16);
    this.capacity = 16;
    this.size = 0;
}
isEmpty() {
    return this.size === 0;
}
keys() {
    const result = [];

    for(let i = 0; i < this.capacity; i++) {
 let current = this.buckets[i];

 while(current !== null && current !== undefined) {
    result.push(current.key);
    current = current.next;
 }
    }
    return result;
}
values() {  

        const result = [];

        for(let i = 0; i < this.capacity; i++) {
            let current = this.buckets[i];

            while(current !== null && current !== undefined) {
                result.push(current.value);
                current = current.next;
            
            }
        }
        return result;
    }
    entries() {
        const result = [];
        
        for(let i = 0; i < this.capacity; i++) {
            let current = this.buckets[i];  

            while(current !== null && current !== undefined) {
                result.push([current.key, current.value]);
                current = current.next;
            }
        }
        return result;
    }
}
export { HashMap };