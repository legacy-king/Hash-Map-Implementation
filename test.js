import { HashMap } from "./hash.js";

const map = new HashMap();


console.log('Testing hash Function:');
console.log(map.hash("apple"));
console.log('apple again:', map.hash("apple"));
console.log("banana:", map.hash("banana"));
console.log("grape:", map.hash("grape"));
console.log("orange:", map.hash("orange"));
console.log("melon:", map.hash("melon"));
console.log("kiwi:", map.hash("kiwi"));
console.log();

console.log("===Testiing set Method===");
map.set("apple", "red");
console.log("After Apple, Size:", map.size); 
map.set("banana", "yellow");
console.log("After Banana, Size: ", map.size);
map.set("grape", "purple");
console.log("After Grape, Size: ", map.size);
map.set("orange", "orange");
console.log("After Orange, Size: ", map.size);
map.set("melon", "green");
console.log("After Melon, Size: ", map.size);
map.set("kiwi", "brown");
console.log("After Kiwi, Size: ", map.size);

console.log();

console.log("Testing Bucket Contents:");
map.buckets.forEach((bucket, index) => {
    if(bucket !== undefined && bucket !== null) {
        let current = bucket;
        const items = [];
        while(current) {
            items.push(`{${current.key}: ${current.value}}`);
            current = current.next;
        }
        console.log(`Bucket ${index}:`, items.join(" ->"));
    }
});


console.log('=== Testing get() ===');
console.log('Get apple:', map.get('apple'));
console.log('Get banana:', map.get('banana'));
console.log('Get grape:', map.get('grape'));
console.log('Get kiwi:', map.get('kiwi'));
console.log('Get NOTFOUND:', map.get('notfound'));

console.log();
console.log('=== Testing has() ===');
console.log('Has apple?', map.has('apple'));
console.log('Has banana?', map.has('banana'));
console.log('Has NOTFOUND?', map.has('xyz'));
console.log('Has empty string?', map.has(''));


console.log();
console.log('=== Testing remove() ===');
console.log('Size before removes:', map.size);

console.log('Remove apple:', map.remove('apple'));
console.log('Size after removing apple:', map.size);
console.log('Has apple?', map.has('apple'));

console.log('Remove banana:', map.remove('banana'));
console.log('Size after removing banana:', map.size);

console.log('Remove NOTFOUND:', map.remove('xyz'));
console.log('Size after failed remove:', map.size);

console.log();
console.log('Remaining items:');
console.log('grape:', map.get('grape'));
console.log('orange:', map.get('orange'));
console.log('melon:', map.get('melon'));
console.log('kiwi:', map.get('kiwi'));

console.log();
console.log('=== Testing length() ===');
console.log('Current length:', map.length());

console.log();
console.log('=== Testing clear() ===');
map.clear();
console.log('Length after clear:', map.length());
console.log('Has grape after clear?', map.has('grape'));

map.set('test', 'value');
console.log('Length after adding test:', map.length());
console.log('Get test:', map.get('test'));


console.log();
console.log('=== Testing keys(), values(), entries() ===');

map.set('apple', 'red');
map.set('banana', 'yellow');
map.set('grape', 'purple');

console.log('Keys:', map.keys());
console.log('Values:', map.values());
console.log('Entries:', map.entries());

// ============================================
// ASSIGNMENT TEST - RESIZE FUNCTIONALITY
// ============================================
console.log();
console.log('='.repeat(50));
console.log('=== OFFICIAL ASSIGNMENT TEST ===');
console.log('='.repeat(50));
console.log();

const test = new HashMap();

console.log('📊 INITIAL STATE:');
console.log('  Capacity:', test.capacity);
console.log('  Load factor:', test.loadFactor);
console.log('  Size:', test.size);
console.log('  Load level:', (test.size / test.capacity).toFixed(2));
console.log();

console.log('➕ Adding 12 items to reach 0.75 load factor...');
test.set('apple', 'red');
test.set('banana', 'yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');

console.log('📊 AFTER 12 ITEMS:');
console.log('  Capacity:', test.capacity);
console.log('  Size:', test.size);
console.log('  Load level:', (test.size / test.capacity).toFixed(2));
console.log();

console.log('✏️  Overwriting some values (should NOT increase size or capacity)...');
test.set('apple', 'crimson');
test.set('banana', 'bright yellow');
console.log('📊 AFTER OVERWRITES:');
console.log('  Capacity:', test.capacity);
console.log('  Size:', test.size);
console.log('  Load level:', (test.size / test.capacity).toFixed(2));
console.log();

console.log('🚀 Adding 13th item "moon" (SHOULD TRIGGER RESIZE!)...');
test.set('moon', 'silver');

console.log('📊 AFTER RESIZE:');
console.log('  Capacity:', test.capacity, test.capacity === 32 ? '✅ (DOUBLED!)' : '❌');
console.log('  Size:', test.size);
console.log('  Load level:', (test.size / test.capacity).toFixed(2));
console.log();

console.log('✅ Testing that all values still exist after resize:');
console.log('  apple:', test.get('apple'));
console.log('  moon:', test.get('moon'));
console.log('  lion:', test.get('lion'));
console.log('  ice cream:', test.get('ice cream'));
console.log();

console.log('📝 All keys:', test.keys());
console.log('   Total keys:', test.keys().length);
console.log();

console.log('🎉 Assignment test complete!');