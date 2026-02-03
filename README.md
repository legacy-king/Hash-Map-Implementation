# HashMap Implementation

A JavaScript implementation of a HashMap data structure with dynamic resizing and collision handling via chaining.

## Features
- Hash function with collision handling
- Dynamic resizing when load factor (0.75) is exceeded
- Methods: `set()`, `get()`, `has()`, `remove()`, `length()`, `clear()`, `keys()`, `values()`, `entries()`
- Comprehensive test suite

## Usage
```javascript
import { HashMap } from './hash.js';

const map = new HashMap();
map.set('apple', 'red');
map.set('banana', 'yellow');
console.log(map.get('apple')); // 'red'
```

Part of [The Odin Project](https://www.theodinproject.com/) curriculum.
