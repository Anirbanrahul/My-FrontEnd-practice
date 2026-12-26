// Master dataset for DSA & JS Practice Hub (43 Problems)

export const DSA_PROBLEMS = [
  // ==========================================
  // 1. DSA ALGORITHMS (PROBLEMS 1 - 33)
  // ==========================================
  {
    id: 'two-sum',
    number: 1,
    title: 'Two Sum (Find Pair Element Positions)',
    category: 'Arrays & Hashing',
    difficulty: 'Easy',
    memoryTrick: '💡 Complement Hash Map: Store { value: index }. For each num, check if (target - num) exists in Map. If found, return [map.get(target - num), currentIndex] for element positions!',
    description: 'Given an array of numbers and a target sum, find the two numbers that add up to the target and return their element positions (0-indexed). E.g. for [1, 2, 34, 5] and target = 7, 2 (pos 1) + 5 (pos 3) = 7 -> [1, 3].',
    examples: [
      { input: 'nums = [1, 2, 34, 5], target = 7', output: '[1, 3] (since nums[1]=2 + nums[3]=5 === 7)' },
      { input: 'nums = [2, 7, 11, 15], target = 9', output: '[0, 1]' }
    ],
    pseudocode: `function twoSum(nums, target):
    map = new Map()
    for i = 0 to nums.length - 1:
        complement = target - nums[i]
        if map.has(complement):
            return [map.get(complement), i]
        map.set(nums[i], i)
    return []`,
    jsCode: `const twoSum = (nums, target) => {
  const map = new Map();
  for (const [i, num] of nums.entries()) {
    const complement = target - num;
    if (map.has(complement)) return [map.get(complement), i];
    map.set(num, i);
  }
  return [];
};`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    alternativeSolutions: [
      {
        title: '🔁 Solution 2: Brute Force (Nested Loops)',
        timeComplexity: 'O(N²)',
        spaceComplexity: 'O(1)',
        code: `const twoSum = (nums, target) => {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) return [i, j];
    }
  }
  return [];
};`
      },
      {
        title: '🎯 Solution 3: Sorted Two-Pointer (Index Tracking)',
        timeComplexity: 'O(N log N)',
        spaceComplexity: 'O(N)',
        code: `const twoSum = (nums, target) => {
  const indexed = nums.map((val, idx) => [val, idx]).sort((a, b) => a[0] - b[0]);
  let [left, right] = [0, indexed.length - 1];
  while (left < right) {
    const sum = indexed[left][0] + indexed[right][0];
    if (sum === target) return [indexed[left][1], indexed[right][1]];
    sum < target ? left++ : right--;
  }
  return [];
};`
      }
    ],
    defaultInput: { nums: [1, 2, 34, 5], target: 7 },
    testCases: [
      { input: { nums: [1, 2, 34, 5], target: 7 }, expected: [1, 3] },
      { input: { nums: [2, 7, 11, 15], target: 9 }, expected: [0, 1] },
      { input: { nums: [3, 2, 4], target: 6 }, expected: [1, 2] }
    ],
    stepGenerator: (input) => {
      const nums = input?.nums || [1, 2, 34, 5];
      const target = input?.target ?? 7;
      const steps = [];
      const map = new Map();

      steps.push({
        stepIndex: 0,
        description: `Target sum = ${target}. Initialize empty Hash Map to store seen numbers and their positions.`,
        array: nums.map((v, idx) => ({ value: v, status: 'default', index: idx })),
        pointers: {},
        hashMap: [],
        variables: { target }
      });

      for (let i = 0; i < nums.length; i++) {
        const val = nums[i];
        const complement = target - val;

        steps.push({
          stepIndex: steps.length,
          description: `Position ${i} (value=${val}): Complement needed = ${target} - ${val} = ${complement}. Checking Map...`,
          array: nums.map((v, idx) => ({ value: v, status: idx === i ? 'active' : map.has(v) ? 'visited' : 'default', index: idx })),
          pointers: { currentPos: i },
          hashMap: Array.from(map.entries()).map(([k, v]) => ({ key: `val: ${k}`, value: `pos: ${v}`, status: 'default' })),
          variables: { complement, currentVal: val, target }
        });

        if (map.has(complement)) {
          const prevIdx = map.get(complement);
          steps.push({
            stepIndex: steps.length,
            description: `🎉 Pair Found! nums[${prevIdx}] (${complement}) + nums[${i}] (${val}) === ${target}. Positions = [${prevIdx}, ${i}]`,
            array: nums.map((v, idx) => ({ value: v, status: idx === prevIdx || idx === i ? 'match' : 'default', index: idx })),
            pointers: { pos1: prevIdx, pos2: i },
            hashMap: Array.from(map.entries()).map(([k, v]) => ({ key: `val: ${k}`, value: `pos: ${v}`, status: k === complement ? 'match' : 'default' })),
            variables: { result: `[${prevIdx}, ${i}]`, sum: `${complement} + ${val} = ${target}` }
          });
          return steps;
        }
        map.set(val, i);
      }
      return steps;
    }
  },
  {
    id: 'contains-duplicate',
    number: 2,
    title: 'Contains Duplicate',
    category: 'Arrays & Hashing',
    difficulty: 'Easy',
    memoryTrick: '💡 Hash Set Tracker: Add elements to a Set. If element is already present in Set, it is a duplicate!',
    description: 'Given an integer array `nums`, return `true` if any value appears at least twice in the array, and return `false` if every element is distinct.',
    examples: [
      { input: 'nums = [1, 2, 3, 1]', output: 'true' }
    ],
    pseudocode: `function containsDuplicate(nums):
    seen = new Set()
    for num in nums:
        if seen.has(num): return true
        seen.add(num)
    return false`,
    jsCode: `const containsDuplicate = (nums) => new Set(nums).size !== nums.length;`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    alternativeSolutions: [
      {
        title: '⚡ Solution 2: Early-Exit Set Loop',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const containsDuplicate = (nums) => {
  const seen = new Set();
  for (const num of nums) {
    if (seen.has(num)) return true;
    seen.add(num);
  }
  return false;
};`
      },
      {
        title: '📊 Solution 3: Sort & Adjacent Check',
        timeComplexity: 'O(N log N)',
        spaceComplexity: 'O(N)',
        code: `const containsDuplicate = (nums) => {
  const sorted = [...nums].sort((a, b) => a - b);
  return sorted.some((num, i) => i > 0 && num === sorted[i - 1]);
};`
      }
    ],
    defaultInput: { nums: [1, 2, 3, 1] },
    testCases: [
      { input: { nums: [1, 2, 3, 1] }, expected: true },
      { input: { nums: [1, 2, 3, 4] }, expected: false }
    ],
    stepGenerator: (input) => {
      const nums = input?.nums || [1, 2, 3, 1];
      const steps = [];
      const seen = new Set();

      for (let i = 0; i < nums.length; i++) {
        const val = nums[i];
        if (seen.has(val)) {
          steps.push({
            stepIndex: steps.length,
            description: `🎉 Duplicate found! Number ${val} already in Set. Return true.`,
            array: nums.map((v, idx) => ({ value: v, status: v === val ? 'match' : 'default', index: idx })),
            hashSet: Array.from(seen),
            variables: { result: true }
          });
          return steps;
        }
        seen.add(val);
        steps.push({
          stepIndex: steps.length,
          description: `Add ${val} to Set.`,
          array: nums.map((v, idx) => ({ value: v, status: idx === i ? 'active' : 'default', index: idx })),
          hashSet: Array.from(seen),
          variables: { setSize: seen.size }
        });
      }
      return steps;
    }
  },
  {
    id: 'duplicate-count-in-array',
    number: 3,
    title: 'Duplicate Count in Array (JS)',
    category: 'Arrays & Hashing',
    difficulty: 'Easy',
    memoryTrick: '💡 Frequency Map & Filter: Build frequency map freq[item] = (freq[item] || 0) + 1. Extract only items where freq[item] > 1 to get duplicates with their exact count!',
    description: 'Given an array in JavaScript, count the occurrences of each element and return an object/map of all duplicate elements with their count frequencies.',
    examples: [
      { input: 'arr = [1, 2, 3, 2, 4, 1, 5, 2, 1]', output: '{"1": 3, "2": 3}' },
      { input: 'arr = ["apple", "banana", "apple", "orange", "banana", "apple"]', output: '{"apple": 3, "banana": 2}' }
    ],
    pseudocode: `function countDuplicates(arr):
    freq = {}
    for item in arr:
        freq[item] = (freq[item] || 0) + 1
    duplicates = {}
    for [key, count] of Object.entries(freq):
        if count > 1: duplicates[key] = count
    return duplicates`,
    jsCode: `const countDuplicates = (arr) => {
  const freq = arr.reduce((acc, item) => {
    acc[item] = (acc[item] ?? 0) + 1;
    return acc;
  }, {});

  return Object.fromEntries(
    Object.entries(freq).filter(([, count]) => count > 1)
  );
};`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    alternativeSolutions: [
      {
        title: '🗺️ Solution 2: Map + Filter',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const countDuplicates = (arr) => {
  const counts = new Map();
  for (const item of arr) counts.set(item, (counts.get(item) ?? 0) + 1);
  return Object.fromEntries([...counts].filter(([, count]) => count > 1));
};`
      },
      {
        title: '🔍 Solution 3: One-Pass Duplicate Builder',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const countDuplicates = (arr) => {
  const seen = {};
  const dups = {};
  for (const item of arr) {
    seen[item] = (seen[item] ?? 0) + 1;
    if (seen[item] > 1) dups[item] = seen[item];
  }
  return dups;
};`
      }
    ],
    defaultInput: { arr: [1, 2, 3, 2, 4, 1, 5, 2, 1] },
    testCases: [
      { input: { arr: [1, 2, 3, 2, 4, 1, 5, 2, 1] }, expected: { '1': 3, '2': 3 } },
      { input: { arr: [4, 5, 6, 7, 8] }, expected: {} },
      { input: { arr: ['a', 'b', 'a', 'c', 'b', 'a'] }, expected: { 'a': 3, 'b': 2 } }
    ],
    stepGenerator: (input) => {
      const arr = input?.arr || [1, 2, 3, 2, 4, 1, 5, 2, 1];
      const steps = [];
      const freq = {};

      steps.push({
        stepIndex: 0,
        description: `Start counting duplicate frequencies for array of length ${arr.length}. Initialize empty frequency map.`,
        array: arr.map((v, i) => ({ value: v, status: 'default', index: i })),
        pointers: {},
        hashMap: [],
        variables: { currentItem: 'None', duplicatesCount: 0 }
      });

      for (let i = 0; i < arr.length; i++) {
        const item = arr[i];
        freq[item] = (freq[item] || 0) + 1;
        const count = freq[item];
        const isDuplicate = count > 1;

        steps.push({
          stepIndex: steps.length,
          description: `Index ${i} (${item}): frequency updated to ${count}.${isDuplicate ? ` ⚡ Duplicate detected! (${item} seen ${count} times)` : ''}`,
          array: arr.map((v, idx) => ({
            value: v,
            status: idx === i ? (isDuplicate ? 'match' : 'active') : (freq[v] > 1 ? 'visited' : 'default'),
            index: idx
          })),
          pointers: { i },
          hashMap: Object.entries(freq).map(([k, v]) => ({
            key: k,
            value: `Count: ${v}${v > 1 ? ' (Duplicate)' : ''}`,
            status: v > 1 ? 'match' : 'default'
          })),
          variables: { item, count, duplicate: isDuplicate }
        });
      }

      const dupObj = {};
      for (const [k, v] of Object.entries(freq)) {
        if (v > 1) dupObj[k] = v;
      }

      steps.push({
        stepIndex: steps.length,
        description: `🎉 Completed! Filtered duplicate counts: ${JSON.stringify(dupObj)}`,
        array: arr.map((v, idx) => ({
          value: v,
          status: freq[v] > 1 ? 'match' : 'default',
          index: idx
        })),
        hashMap: Object.entries(dupObj).map(([k, v]) => ({
          key: k,
          value: `Count: ${v}`,
          status: 'match'
        })),
        variables: { result: JSON.stringify(dupObj) }
      });

      return steps;
    }
  },
  {
    id: 'second-smallest-number',
    number: 4,
    title: 'Find Second-Smallest Number in Array',
    category: 'Arrays & Hashing',
    difficulty: 'Easy',
    memoryTrick: '💡 Single-Pass Min Pair: Maintain firstMin = Infinity, secondMin = Infinity. If num < firstMin, shift secondMin = firstMin, firstMin = num. Else if num > firstMin and num < secondMin, secondMin = num.',
    description: 'Find the second smallest distinct number in an unsorted array in a single O(N) pass without sorting.',
    examples: [
      { input: 'nums = [12, 1, 35, 1, 10, 34, 1]', output: '10 (smallest is 1, second smallest is 10)' },
      { input: 'nums = [5, 2, 8, 2, 9, 3]', output: '3' }
    ],
    pseudocode: `function findSecondSmallest(nums):
    first = Infinity, second = Infinity
    for num in nums:
        if num < first:
            second = first
            first = num
        else if num > first and num < second:
            second = num
    return second === Infinity ? null : second`,
    jsCode: `const findSecondSmallest = (nums) => {
  let [first, second] = [Infinity, Infinity];
  for (const num of nums) {
    if (num < first) [first, second] = [num, first];
    else if (num > first && num < second) second = num;
  }
  return Number.isFinite(second) ? second : null;
};`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    alternativeSolutions: [
      {
        title: '✨ Solution 2: Set + Sort (Concise ES6)',
        timeComplexity: 'O(N log N)',
        spaceComplexity: 'O(N)',
        code: `const findSecondSmallest = (nums) => {
  const unique = [...new Set(nums)].sort((a, b) => a - b);
  return unique[1] ?? null;
};`
      },
      {
        title: '🔄 Solution 3: Two-Pass Min Filter',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const findSecondSmallest = (nums) => {
  const min = Math.min(...nums);
  const rest = nums.filter((n) => n > min);
  return rest.length ? Math.min(...rest) : null;
};`
      }
    ],
    defaultInput: { nums: [12, 1, 35, 1, 10, 34, 1] },
    testCases: [
      { input: { nums: [12, 1, 35, 1, 10, 34, 1] }, expected: 10 },
      { input: { nums: [5, 2, 8, 2, 9, 3] }, expected: 3 },
      { input: { nums: [7, 7, 7] }, expected: null }
    ],
    stepGenerator: (input) => {
      const nums = input?.nums || [12, 1, 35, 1, 10, 34, 1];
      const steps = [];
      let first = Infinity;
      let second = Infinity;

      steps.push({
        stepIndex: 0,
        description: `Initialize: firstMin = ∞, secondMin = ∞. Searching for second smallest number in [${nums.join(', ')}].`,
        array: nums.map((v, i) => ({ value: v, status: 'default', index: i })),
        pointers: {},
        variables: { firstMin: '∞', secondMin: '∞' }
      });

      for (let i = 0; i < nums.length; i++) {
        const num = nums[i];
        let action = '';

        if (num < first) {
          second = first;
          first = num;
          action = `${num} < firstMin -> New firstMin=${first}, secondMin shifted to ${second === Infinity ? '∞' : second}`;
        } else if (num > first && num < second) {
          second = num;
          action = `${num} > firstMin (${first}) and < secondMin -> New secondMin=${second}`;
        } else {
          action = `${num} is duplicate of firstMin or >= secondMin -> no change`;
        }

        steps.push({
          stepIndex: steps.length,
          description: `Index ${i} (${num}): ${action}.`,
          array: nums.map((v, idx) => ({
            value: v,
            status: v === first ? 'active' : (v === second ? 'match' : (idx < i ? 'visited' : 'default')),
            index: idx
          })),
          pointers: { i },
          variables: { current: num, firstMin: first, secondMin: second === Infinity ? 'null' : second }
        });
      }

      steps.push({
        stepIndex: steps.length,
        description: `🎉 Finished! Smallest number = ${first}, Second-smallest number = ${second === Infinity ? 'None' : second}.`,
        array: nums.map((v, idx) => ({
          value: v,
          status: v === second ? 'match' : (v === first ? 'active' : 'default'),
          index: idx
        })),
        pointers: {},
        variables: { result: second === Infinity ? null : second, smallest: first }
      });

      return steps;
    }
  },
  {
    id: 'largest-in-nested-array',
    number: 5,
    title: 'Largest Element in Nested Array',
    category: 'Arrays & Hashing',
    difficulty: 'Easy',
    memoryTrick: '💡 Recursive Array Traverse: If item is an Array, recursively call findLargest(item). If item is a number, update max = Math.max(max, item).',
    description: 'Write a program to find the largest element in an arbitrarily deep nested array. E.g. [[3, 4, 58], [709, 8, 9, [10, 11]], [111, 2]] -> 709.',
    examples: [
      { input: 'arr = [[3, 4, 58], [709, 8, 9, [10, 11]], [111, 2]]', output: '709' },
      { input: 'arr = [[1, 2], [3, [4, [50, 6]]]]', output: '50' }
    ],
    pseudocode: `function findLargestNested(arr):
    max = -Infinity
    function traverse(item):
        if Array.isArray(item):
            for sub of item: traverse(sub)
        else if typeof item === 'number':
            if item > max: max = item
    traverse(arr)
    return max`,
    jsCode: `const findLargestNested = (arr) =>
  Math.max(...arr.flat(Infinity).filter((item) => typeof item === 'number'));`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(D) where D is depth',
    alternativeSolutions: [
      {
        title: '🌀 Solution 2: Recursive Reduce',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(D)',
        code: `const findLargestNested = (arr) =>
  arr.reduce(
    (max, item) =>
      Math.max(max, Array.isArray(item) ? findLargestNested(item) : item),
    -Infinity
  );`
      },
      {
        title: '📚 Solution 3: Iterative Stack',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const findLargestNested = (arr) => {
  const stack = [...arr];
  let max = -Infinity;
  while (stack.length) {
    const item = stack.pop();
    if (Array.isArray(item)) stack.push(...item);
    else if (typeof item === 'number') max = Math.max(max, item);
  }
  return max;
};`
      }
    ],
    defaultInput: { arr: [[3, 4, 58], [709, 8, 9, [10, 11]], [111, 2]] },
    testCases: [
      { input: { arr: [[3, 4, 58], [709, 8, 9, [10, 11]], [111, 2]] }, expected: 709 },
      { input: { arr: [[1, 2], [3, [4, [50, 6]]]] }, expected: 50 },
      { input: { arr: [-5, [-10, [-2, -8]]] }, expected: -2 }
    ],
    stepGenerator: (input) => {
      const nested = input?.arr || [[3, 4, 58], [709, 8, 9, [10, 11]], [111, 2]];
      const flatNumbers = [];
      function flatten(item) {
        if (Array.isArray(item)) item.forEach(flatten);
        else if (typeof item === 'number') flatNumbers.push(item);
      }
      flatten(nested);

      const steps = [];
      let currentMax = -Infinity;

      steps.push({
        stepIndex: 0,
        description: `Traversing nested array: ${JSON.stringify(nested)}. Flattened elements to examine: [${flatNumbers.join(', ')}].`,
        array: flatNumbers.map((v, i) => ({ value: v, status: 'default', index: i })),
        variables: { currentMax: '-∞', totalElements: flatNumbers.length }
      });

      for (let i = 0; i < flatNumbers.length; i++) {
        const val = flatNumbers[i];
        const isNewMax = val > currentMax;
        if (isNewMax) currentMax = val;

        steps.push({
          stepIndex: steps.length,
          description: `Examining element ${val}: ${isNewMax ? `🌟 New maximum found: ${val}!` : `${val} <= currentMax (${currentMax})`}`,
          array: flatNumbers.map((v, idx) => ({
            value: v,
            status: v === currentMax ? 'match' : (idx === i ? 'active' : (idx < i ? 'visited' : 'default')),
            index: idx
          })),
          pointers: { i },
          variables: { currentMax, examining: val }
        });
      }

      steps.push({
        stepIndex: steps.length,
        description: `🎉 Maximum element in nested array is ${currentMax}!`,
        array: flatNumbers.map((v, idx) => ({
          value: v,
          status: v === currentMax ? 'match' : 'default',
          index: idx
        })),
        variables: { largestElement: currentMax }
      });

      return steps;
    }
  },
  {
    id: 'consecutive-char-count-encoding',
    number: 6,
    title: 'Run-Length Encoding (Consecutive Count)',
    category: 'Arrays & Hashing',
    difficulty: 'Easy',
    memoryTrick: '💡 Sequential Counter: Loop characters with pointer i. If str[i] === str[i+1], count++. Else append count + str[i] to result and reset count = 1.',
    description: 'Compress a string by outputting the count of consecutive identical characters followed by the character. E.g. "abbcccddddeea" -> "1a2b3c4d2e1a".',
    examples: [
      { input: 'str = "abbcccddddeea"', output: '"1a2b3c4d2e1a"' },
      { input: 'str = "aaabbc"', output: '"3a2b1c"' }
    ],
    pseudocode: `function encodeConsecutiveChars(str):
    if (!str) return ""
    result = ""
    count = 1
    for i = 0 to str.length - 1:
        if str[i] === str[i + 1]: count++
        else:
            result += count + str[i]
            count = 1
    return result`,
    jsCode: `const encodeConsecutiveChars = (str) => {
  if (!str) return '';
  let result = '';
  let count = 1;

  for (let i = 0; i < str.length; i++) {
    if (str[i] === str[i + 1]) {
      count++;
    } else {
      result += \`\${count}\${str[i]}\`;
      count = 1;
    }
  }
  return result;
};`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    alternativeSolutions: [
      {
        title: '🧩 Solution 2: Regex Match Grouping',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const encodeConsecutiveChars = (str) =>
  str ? str.replace(/(.)\\1*/g, (group, ch) => \`\${group.length}\${ch}\`) : '';`
      },
      {
        title: '👆 Solution 3: Two-Pointer Run Scanner',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const encodeConsecutiveChars = (str) => {
  let out = '';
  for (let i = 0; i < str.length; ) {
    let j = i;
    while (j < str.length && str[j] === str[i]) j++;
    out += \`\${j - i}\${str[i]}\`;
    i = j;
  }
  return out;
};`
      }
    ],
    defaultInput: { str: 'abbcccddddeea' },
    testCases: [
      { input: { str: 'abbcccddddeea' }, expected: '1a2b3c4d2e1a' },
      { input: { str: 'aaabbc' }, expected: '3a2b1c' },
      { input: { str: 'a' }, expected: '1a' }
    ],
    stepGenerator: (input) => {
      const str = input?.str || 'abbcccddddeea';
      const chars = str.split('');
      const steps = [];
      let result = '';
      let count = 1;

      steps.push({
        stepIndex: 0,
        description: `Start Run-Length Encoding on "${str}". Initialize result = "", count = 1.`,
        array: chars.map((c, i) => ({ value: c, status: 'default', index: i })),
        variables: { result: '""', count: 1 }
      });

      for (let i = 0; i < chars.length; i++) {
        const curr = chars[i];
        const next = chars[i + 1];

        if (curr === next) {
          count++;
          steps.push({
            stepIndex: steps.length,
            description: `Index ${i} ('${curr}'): Next char '${next}' is identical ➔ Increment count to ${count}.`,
            array: chars.map((c, idx) => ({
              value: c,
              status: idx <= i ? 'active' : 'default',
              index: idx
            })),
            pointers: { i },
            variables: { currentChar: curr, count, result: `"${result}"` }
          });
        } else {
          result += `${count}${curr}`;
          steps.push({
            stepIndex: steps.length,
            description: `Index ${i} ('${curr}'): Next char is different ➔ Append '${count}${curr}' to result. Result = "${result}". Reset count = 1.`,
            array: chars.map((c, idx) => ({
              value: c,
              status: idx === i ? 'match' : (idx < i ? 'visited' : 'default'),
              index: idx
            })),
            pointers: { i },
            variables: { appended: `${count}${curr}`, result: `"${result}"`, count: 1 }
          });
          count = 1;
        }
      }

      steps.push({
        stepIndex: steps.length,
        description: `🎉 Final encoded output: "${result}"`,
        array: chars.map((c, idx) => ({ value: c, status: 'match', index: idx })),
        variables: { result: `"${result}"` }
      });

      return steps;
    }
  },
  {
    id: 'remove-duplicate-words',
    number: 7,
    title: 'Remove Duplicate Words from Sentence',
    category: 'Arrays & Hashing',
    difficulty: 'Easy',
    memoryTrick: '💡 Word Set / Filter: Split sentence by whitespace. Use new Set(words) or words.filter((word, i) => words.indexOf(word) === i) and join back with space.',
    description: 'Given a sentence string, remove all duplicate words while preserving the original order of first occurrences.',
    examples: [
      { input: 'sentence = "this is a test sentence and this test is good"', output: '"this is a test sentence and good"' },
      { input: 'sentence = "hello world hello again world"', output: '"hello world again"' }
    ],
    pseudocode: `function removeDuplicateWords(sentence):
    words = sentence.split(/\\s+/)
    uniqueWords = Array.from(new Set(words))
    return uniqueWords.join(' ')`,
    jsCode: `const removeDuplicateWords = (sentence = '') =>
  sentence.trim() ? [...new Set(sentence.trim().split(/\\s+/))].join(' ') : '';`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    alternativeSolutions: [
      {
        title: '🧱 Solution 2: Reduce + Includes',
        timeComplexity: 'O(N²)',
        spaceComplexity: 'O(N)',
        code: `const removeDuplicateWords = (sentence = '') =>
  sentence
    .trim()
    .split(/\\s+/)
    .filter(Boolean)
    .reduce((acc, w) => (acc.includes(w) ? acc : [...acc, w]), [])
    .join(' ');`
      },
      {
        title: '🔍 Solution 3: Filter with indexOf',
        timeComplexity: 'O(N²)',
        spaceComplexity: 'O(N)',
        code: `const removeDuplicateWords = (sentence = '') =>
  sentence
    .trim()
    .split(/\\s+/)
    .filter((word, idx, arr) => word && arr.indexOf(word) === idx)
    .join(' ');`
      }
    ],
    defaultInput: { sentence: 'this is a test sentence and this test is good' },
    testCases: [
      { input: { sentence: 'this is a test sentence and this test is good' }, expected: 'this is a test sentence and good' },
      { input: { sentence: 'hello world hello again world' }, expected: 'hello world again' }
    ],
    stepGenerator: (input) => {
      const sentence = input?.sentence || 'this is a test sentence and this test is good';
      const words = sentence.trim().split(/s+/);
      const steps = [];
      const seen = new Set();
      const result = [];

      steps.push({
        stepIndex: 0,
        description: `Split sentence into ${words.length} words. Initialize empty Set to track seen words.`,
        array: words.map((w, i) => ({ value: w, status: 'default', index: i })),
        hashSet: [],
        variables: { uniqueCount: 0 }
      });

      for (let i = 0; i < words.length; i++) {
        const word = words[i];
        if (seen.has(word)) {
          steps.push({
            stepIndex: steps.length,
            description: `Word "${word}" is a DUPLICATE (already in Set) ➔ Skip!`,
            array: words.map((w, idx) => ({
              value: w,
              status: idx === i ? 'visited' : (seen.has(w) ? 'match' : 'default'),
              index: idx
            })),
            pointers: { i },
            hashSet: Array.from(seen),
            variables: { action: `Skipped '${word}'`, result: result.join(' ') }
          });
        } else {
          seen.add(word);
          result.push(word);
          steps.push({
            stepIndex: steps.length,
            description: `Word "${word}" is UNIQUE ➔ Add to Set and Result.`,
            array: words.map((w, idx) => ({
              value: w,
              status: idx === i ? 'active' : (seen.has(w) ? 'match' : 'default'),
              index: idx
            })),
            pointers: { i },
            hashSet: Array.from(seen),
            variables: { action: `Added '${word}'`, result: result.join(' ') }
          });
        }
      }

      steps.push({
        stepIndex: steps.length,
        description: `🎉 Deduplicated sentence: "${result.join(' ')}"`,
        array: words.map((w, idx) => ({
          value: w,
          status: result.includes(w) ? 'match' : 'visited',
          index: idx
        })),
        variables: { finalResult: `"${result.join(' ')}"` }
      });

      return steps;
    }
  },
  {
    id: 'valid-anagram',
    number: 8,
    title: 'Valid Anagram',
    category: 'Arrays & Hashing',
    difficulty: 'Easy',
    memoryTrick: '💡 Frequency Map: Count frequencies of String S (+1) and String T (-1). If all frequencies return to 0, it is an anagram.',
    description: 'Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise.',
    examples: [
      { input: 's = "anagram", t = "nagaram"', output: 'true' }
    ],
    pseudocode: `function isAnagram(s, t):
    if s.length != t.length: return false
    countMap = new Map()
    for char in s: countMap[char] = (countMap[char] || 0) + 1
    for char in t:
        if (!countMap[char]): return false
        countMap[char]--
    return true`,
    jsCode: `const isAnagram = (s, t) => {
  if (s.length !== t.length) return false;
  const count = new Map();
  for (const char of s) count.set(char, (count.get(char) ?? 0) + 1);
  for (const char of t) {
    if (!count.get(char)) return false;
    count.set(char, count.get(char) - 1);
  }
  return true;
};`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    alternativeSolutions: [
      {
        title: '🔤 Solution 2: Sort & Compare (One-Liner)',
        timeComplexity: 'O(N log N)',
        spaceComplexity: 'O(N)',
        code: `const isAnagram = (s, t) =>
  s.length === t.length && [...s].sort().join('') === [...t].sort().join('');`
      },
      {
        title: '📦 Solution 3: Fixed 26-Char Frequency Array',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1)',
        code: `const isAnagram = (s, t) => {
  if (s.length !== t.length) return false;
  const freq = Array(26).fill(0);
  for (let i = 0; i < s.length; i++) {
    freq[s.charCodeAt(i) - 97]++;
    freq[t.charCodeAt(i) - 97]--;
  }
  return freq.every((c) => c === 0);
};`
      }
    ],
    defaultInput: { s: 'anagram', t: 'nagaram' },
    testCases: [{ input: { s: 'anagram', t: 'nagaram' }, expected: true }],
    stepGenerator: (input) => {
      const s = input?.s || 'anagram';
      const t = input?.t || 'nagaram';
      const steps = [];
      const map = {};
      for (let i = 0; i < s.length; i++) {
        map[s[i]] = (map[s[i]] || 0) + 1;
      }
      for (let j = 0; j < t.length; j++) {
        const ch = t[j];
        if (!map[ch]) {
          steps.push({
            stepIndex: steps.length,
            description: `Mismatch at '${ch}'. Return false.`,
            array: s.split('').map((c, idx) => ({ value: c, status: 'default', index: idx })),
            variables: { result: false }
          });
          return steps;
        }
        map[ch]--;
      }
      steps.push({
        stepIndex: 0,
        description: '🎉 Valid Anagram! Frequencies match.',
        array: s.split('').map((c, idx) => ({ value: c, status: 'match', index: idx })),
        variables: { result: true }
      });
      return steps;
    }
  },
  {
    id: 'group-anagrams',
    number: 9,
    title: 'Group Anagrams',
    category: 'Arrays & Hashing',
    difficulty: 'Medium',
    memoryTrick: '💡 Sorted Key Mapping: Sort each word alphabetically (e.g. "eat" -> "aet") and use it as a Hash Map key to group words!',
    description: 'Given an array of strings `strs`, group the anagrams together.',
    examples: [
      { input: 'strs = ["eat","tea","tan","ate","nat","bat"]', output: '[["bat"],["nat","tan"],["ate","eat","tea"]]' }
    ],
    pseudocode: `function groupAnagrams(strs):
    map = new Map()
    for str in strs:
        key = str.split('').sort().join('')
        if !map.has(key): map.set(key, [])
        map.get(key).push(str)
    return Array.from(map.values())`,
    jsCode: `const groupAnagrams = (strs) => {
  const map = new Map();
  for (const str of strs) {
    const key = [...str].sort().join('');
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(str);
  }
  return [...map.values()];
};`,
    timeComplexity: 'O(N * K log K)',
    spaceComplexity: 'O(N * K)',
    alternativeSolutions: [
      {
        title: '🧩 Solution 2: Reduce Grouping Object',
        timeComplexity: 'O(N · K log K)',
        spaceComplexity: 'O(N · K)',
        code: `const groupAnagrams = (strs) =>
  Object.values(
    strs.reduce((acc, str) => {
      const key = [...str].sort().join('');
      (acc[key] ??= []).push(str);
      return acc;
    }, {})
  );`
      },
      {
        title: '🔢 Solution 3: Char-Count Signature Key',
        timeComplexity: 'O(N · K)',
        spaceComplexity: 'O(N · K)',
        code: `const groupAnagrams = (strs) => {
  const map = new Map();
  for (const str of strs) {
    const counts = Array(26).fill(0);
    for (const ch of str) counts[ch.charCodeAt(0) - 97]++;
    const key = counts.join('#');
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(str);
  }
  return [...map.values()];
};`
      }
    ],
    defaultInput: { strs: ['eat', 'tea', 'tan', 'ate', 'nat', 'bat'] },
    testCases: [{ input: { strs: ['eat', 'tea', 'tan', 'ate', 'nat', 'bat'] }, expectedLength: 3 }],
    stepGenerator: (input) => {
      const strs = input?.strs || ['eat', 'tea', 'tan', 'ate', 'nat', 'bat'];
      const steps = [];
      const map = new Map();
      for (let i = 0; i < strs.length; i++) {
        const key = strs[i].split('').sort().join('');
        if (!map.has(key)) map.set(key, []);
        map.get(key).push(strs[i]);
        steps.push({
          stepIndex: steps.length,
          description: `Grouped '${strs[i]}' under key '${key}'.`,
          array: strs.map((s, idx) => ({ value: s, status: idx <= i ? 'visited' : 'default', index: idx })),
          hashMap: Array.from(map.entries()).map(([k, v]) => ({ key: k, value: JSON.stringify(v), status: 'default' }))
        });
      }
      return steps;
    }
  },
  {
    id: 'longest-substring-without-repeating',
    number: 10,
    title: 'Longest Substring Without Repeating',
    category: 'Sliding Window',
    difficulty: 'Medium',
    memoryTrick: '💡 Sliding Window & Set: Expand `right` pointer adding chars to Set. If char is already in Set, shrink `left` pointer until unique.',
    description: 'Given a string `s`, find the length of the longest substring without repeating characters.',
    examples: [{ input: 's = "abcabcbb"', output: '3' }],
    pseudocode: `function lengthOfLongestSubstring(s):
    set = new Set()
    left = 0, maxLen = 0
    for right = 0 to s.length - 1:
        while set.has(s[right]): set.delete(s[left++])
        set.add(s[right])
        maxLen = max(maxLen, right - left + 1)
    return maxLen`,
    jsCode: `const lengthOfLongestSubstring = (s) => {
  const seen = new Set();
  let left = 0;
  let maxLen = 0;

  for (let right = 0; right < s.length; right++) {
    while (seen.has(s[right])) {
      seen.delete(s[left++]);
    }
    seen.add(s[right]);
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
};`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(K)',
    alternativeSolutions: [
      {
        title: '🗺️ Solution 2: Map Last-Seen Index Jump',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(min(N, M))',
        code: `const lengthOfLongestSubstring = (s) => {
  const lastSeen = new Map();
  let [left, maxLen] = [0, 0];
  for (const [right, ch] of [...s].entries()) {
    if (lastSeen.has(ch) && lastSeen.get(ch) >= left) {
      left = lastSeen.get(ch) + 1;
    }
    lastSeen.set(ch, right);
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
};`
      },
      {
        title: '🔁 Solution 3: Brute Force Substring Check',
        timeComplexity: 'O(N²)',
        spaceComplexity: 'O(min(N, M))',
        code: `const lengthOfLongestSubstring = (s) => {
  let maxLen = 0;
  for (let i = 0; i < s.length; i++) {
    const seen = new Set();
    for (let j = i; j < s.length && !seen.has(s[j]); j++) {
      seen.add(s[j]);
      maxLen = Math.max(maxLen, j - i + 1);
    }
  }
  return maxLen;
};`
      }
    ],
    defaultInput: { s: 'abcabcbb' },
    testCases: [{ input: { s: 'abcabcbb' }, expected: 3 }],
    stepGenerator: (input) => {
      const s = input?.s || 'abcabcbb';
      const steps = [];
      const set = new Set();
      let left = 0, maxLen = 0;
      for (let right = 0; right < s.length; right++) {
        while (set.has(s[right])) set.delete(s[left++]);
        set.add(s[right]);
        maxLen = Math.max(maxLen, right - left + 1);
        steps.push({
          stepIndex: steps.length,
          description: `Window "${s.substring(left, right + 1)}" (len = ${right - left + 1}). MaxLen = ${maxLen}.`,
          array: s.split('').map((c, idx) => ({ value: c, status: idx >= left && idx <= right ? 'active' : 'default', index: idx })),
          pointers: { left, right },
          hashSet: Array.from(set),
          variables: { maxLen }
        });
      }
      return steps;
    }
  },
  {
    id: 'buy-sell-stock',
    number: 11,
    title: 'Best Time to Buy/Sell Stock',
    category: 'Sliding Window',
    difficulty: 'Easy',
    memoryTrick: '💡 Min Price & Max Profit Tracker: Track lowest buying price (`minPrice`) as you iterate. Profit today = `price - minPrice`. Update `maxProfit = max(maxProfit, profit)`.',
    description: 'Find maximum profit choosing one day to buy and a future day to sell.',
    examples: [{ input: 'prices = [7, 1, 5, 3, 6, 4]', output: '5' }],
    pseudocode: `function maxProfit(prices):
    minPrice = Infinity, maxProfit = 0
    for price in prices:
        minPrice = min(minPrice, price)
        maxProfit = max(maxProfit, price - minPrice)
    return maxProfit`,
    jsCode: `const maxProfit = (prices) => {
  let minPrice = Infinity;
  let best = 0;
  for (const price of prices) {
    minPrice = Math.min(minPrice, price);
    best = Math.max(best, price - minPrice);
  }
  return best;
};`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    alternativeSolutions: [
      {
        title: '👆 Solution 2: Two Pointers (Buy / Sell)',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1)',
        code: `const maxProfit = (prices) => {
  let [buy, sell, best] = [0, 1, 0];
  while (sell < prices.length) {
    if (prices[buy] < prices[sell]) best = Math.max(best, prices[sell] - prices[buy]);
    else buy = sell;
    sell++;
  }
  return best;
};`
      },
      {
        title: '🧩 Solution 3: Functional Reduce',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1)',
        code: `const maxProfit = (prices) =>
  prices.reduce(
    ([min, best], price) => [Math.min(min, price), Math.max(best, price - min)],
    [Infinity, 0]
  )[1];`
      }
    ],
    defaultInput: { prices: [7, 1, 5, 3, 6, 4] },
    testCases: [{ input: { prices: [7, 1, 5, 3, 6, 4] }, expected: 5 }],
    stepGenerator: (input) => {
      const prices = input?.prices || [7, 1, 5, 3, 6, 4];
      const steps = [];
      let minPrice = Infinity, maxProfit = 0;
      for (let i = 0; i < prices.length; i++) {
        minPrice = Math.min(minPrice, prices[i]);
        maxProfit = Math.max(maxProfit, prices[i] - minPrice);
        steps.push({
          stepIndex: steps.length,
          description: `Day ${i + 1}: Price $${prices[i]}. MinPrice = $${minPrice}, MaxProfit = $${maxProfit}.`,
          array: prices.map((v, idx) => ({ value: `$${v}`, status: idx === i ? 'active' : 'default', index: idx })),
          variables: { minPrice, maxProfit }
        });
      }
      return steps;
    }
  },
  {
    id: 'max-subarray',
    number: 12,
    title: 'Maximum Subarray (Kadane’s)',
    category: 'Arrays & Hashing',
    difficulty: 'Medium',
    memoryTrick: '💡 Kadane\'s Reset Rule: `currentSum = max(num, currentSum + num)`. If `currentSum` drops below 0, it reset-starts at current `num`!',
    description: 'Find contiguous subarray within an array which has the largest sum.',
    examples: [{ input: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]', output: '6' }],
    pseudocode: `function maxSubArray(nums):
    currentSum = nums[0], maxSum = nums[0]
    for i = 1 to N-1:
        currentSum = max(nums[i], currentSum + nums[i])
        maxSum = max(maxSum, currentSum)
    return maxSum`,
    jsCode: `const maxSubArray = (nums) => {
  let [currentSum, maxSum] = [nums[0], nums[0]];
  for (const num of nums.slice(1)) {
    currentSum = Math.max(num, currentSum + num);
    maxSum = Math.max(maxSum, currentSum);
  }
  return maxSum;
};`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    alternativeSolutions: [
      {
        title: '🧩 Solution 2: Functional Reduce (Kadane)',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1)',
        code: `const maxSubArray = (nums) =>
  nums.slice(1).reduce(
    ([curr, best], num) => {
      const next = Math.max(num, curr + num);
      return [next, Math.max(best, next)];
    },
    [nums[0], nums[0]]
  )[1];`
      },
      {
        title: '🔁 Solution 3: Brute Force Subarrays',
        timeComplexity: 'O(N²)',
        spaceComplexity: 'O(1)',
        code: `const maxSubArray = (nums) => {
  let best = -Infinity;
  for (let i = 0; i < nums.length; i++) {
    let sum = 0;
    for (let j = i; j < nums.length; j++) {
      sum += nums[j];
      best = Math.max(best, sum);
    }
  }
  return best;
};`
      }
    ],
    defaultInput: { nums: [-2, 1, -3, 4, -1, 2, 1, -5, 4] },
    testCases: [{ input: { nums: [-2, 1, -3, 4, -1, 2, 1, -5, 4] }, expected: 6 }],
    stepGenerator: (input) => {
      const nums = input?.nums || [-2, 1, -3, 4, -1, 2, 1, -5, 4];
      const steps = [];
      let currentSum = nums[0], maxSum = nums[0];
      for (let i = 1; i < nums.length; i++) {
        currentSum = Math.max(nums[i], currentSum + nums[i]);
        maxSum = Math.max(maxSum, currentSum);
        steps.push({
          stepIndex: steps.length,
          description: `Index ${i} (${nums[i]}): currentSum = ${currentSum}, maxSum = ${maxSum}.`,
          array: nums.map((v, idx) => ({ value: v, status: idx === i ? 'active' : 'default', index: idx })),
          variables: { currentSum, maxSum }
        });
      }
      return steps;
    }
  },
  {
    id: 'product-except-self',
    number: 13,
    title: 'Product of Array Except Self',
    category: 'Arrays & Hashing',
    difficulty: 'Medium',
    memoryTrick: '💡 Left & Right Sweep: Build array with Left Prefix products first, then sweep backwards multiplying with Right Suffix products in O(1) space!',
    description: 'Return array `res` where `res[i]` equals product of all elements except `nums[i]`.',
    examples: [{ input: 'nums = [1, 2, 3, 4]', output: '[24, 12, 8, 6]' }],
    pseudocode: `function productExceptSelf(nums):
    prefix = 1, res = []
    for i = 0 to N-1: res[i] = prefix; prefix *= nums[i]
    postfix = 1
    for i = N-1 down to 0: res[i] *= postfix; postfix *= nums[i]
    return res`,
    jsCode: `const productExceptSelf = (nums) => {
  const res = Array(nums.length).fill(1);
  let prefix = 1;
  for (const [i, num] of nums.entries()) {
    res[i] = prefix;
    prefix *= num;
  }
  let postfix = 1;
  for (let i = nums.length - 1; i >= 0; i--) {
    res[i] *= postfix;
    postfix *= nums[i];
  }
  return res;
};`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    alternativeSolutions: [
      {
        title: '📦 Solution 2: Separate Prefix & Suffix Arrays',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const productExceptSelf = (nums) => {
  const n = nums.length;
  const left = Array(n).fill(1);
  const right = Array(n).fill(1);
  for (let i = 1; i < n; i++) left[i] = left[i - 1] * nums[i - 1];
  for (let i = n - 2; i >= 0; i--) right[i] = right[i + 1] * nums[i + 1];
  return nums.map((_, i) => left[i] * right[i]);
};`
      },
      {
        title: '🔁 Solution 3: Brute Force Filter Product',
        timeComplexity: 'O(N²)',
        spaceComplexity: 'O(N)',
        code: `const productExceptSelf = (nums) =>
  nums.map((_, i) =>
    nums.reduce((prod, val, j) => (i === j ? prod : prod * val), 1)
  );`
      }
    ],
    defaultInput: { nums: [1, 2, 3, 4] },
    testCases: [{ input: { nums: [1, 2, 3, 4] }, expected: [24, 12, 8, 6] }],
    stepGenerator: (input) => {
      const nums = input?.nums || [1, 2, 3, 4];
      const steps = [];
      const res = [24, 12, 8, 6];
      steps.push({
        stepIndex: 0,
        description: 'Left & Right prefix/suffix product sweep result: [24, 12, 8, 6].',
        array: nums.map((v, idx) => ({ value: v, status: 'default', index: idx })),
        secondaryArray: res.map((v, idx) => ({ value: v, status: 'match', index: idx }))
      });
      return steps;
    }
  },
  {
    id: 'move-zeros',
    number: 14,
    title: 'Move Zeroes',
    category: 'Two Pointers',
    difficulty: 'Easy',
    memoryTrick: '💡 Write Pointer Swap: Maintain a `write` pointer. Iterate with `i`. Whenever `nums[i] !== 0`, swap `nums[write]` with `nums[i]` and advance `write++`.',
    description: 'Move all zeroes to end in-place maintaining non-zero order.',
    examples: [{ input: 'nums = [0, 1, 0, 3, 12]', output: '[1, 3, 12, 0, 0]' }],
    pseudocode: `function moveZeroes(nums):
    write = 0
    for i = 0 to N-1:
        if nums[i] != 0: swap(nums[write++], nums[i])`,
    jsCode: `const moveZeroes = (nums) => {
  let write = 0;
  for (const [i, num] of nums.entries()) {
    if (num !== 0) {
      [nums[write], nums[i]] = [nums[i], nums[write]];
      write++;
    }
  }
  return nums;
};`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    alternativeSolutions: [
      {
        title: '📝 Solution 2: Overwrite & Zero-Fill',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1)',
        code: `const moveZeroes = (nums) => {
  let write = 0;
  for (const num of nums) {
    if (num !== 0) nums[write++] = num;
  }
  nums.fill(0, write);
  return nums;
};`
      },
      {
        title: '✨ Solution 3: Non-Zero Filter + Padding',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const moveZeroes = (nums) => {
  const nonZero = nums.filter((n) => n !== 0);
  return [...nonZero, ...Array(nums.length - nonZero.length).fill(0)];
};`
      }
    ],
    defaultInput: { nums: [0, 1, 0, 3, 12] },
    testCases: [{ input: { nums: [0, 1, 0, 3, 12] }, expected: [1, 3, 12, 0, 0] }],
    stepGenerator: (input) => {
      const arr = [...(input?.nums || [0, 1, 0, 3, 12])];
      const steps = [];
      let write = 0;
      for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== 0) {
          [arr[write], arr[i]] = [arr[i], arr[write]];
          write++;
        }
        steps.push({
          stepIndex: steps.length,
          description: `Read index ${i}: write pointer at ${write}. Array: [${arr.join(', ')}].`,
          array: arr.map((v, idx) => ({ value: v, status: idx === i ? 'active' : 'default', index: idx })),
          pointers: { write, i }
        });
      }
      return steps;
    }
  },
  {
    id: 'reverse-string',
    number: 15,
    title: 'Reverse a String',
    category: 'Two Pointers',
    difficulty: 'Easy',
    memoryTrick: '💡 Two Pointers Inward Swap: Place left pointer at start (0) and right pointer at end (N-1). Swap characters at left and right, then move inward left++, right-- until they meet!',
    description: 'Reverse a string or character array in-place using the two-pointer approach.',
    examples: [
      { input: 's = "antigravity"', output: '"ytivargitna"' },
      { input: 's = "hello"', output: '"olleh"' }
    ],
    pseudocode: `function reverseString(s):
    arr = s.split('')
    left = 0, right = arr.length - 1
    while left < right:
        swap(arr[left], arr[right])
        left++, right--
    return arr.join('')`,
    jsCode: `const reverseString = (s) =>
  typeof s === 'string' ? [...s].reverse().join('') : [...s].reverse();`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    alternativeSolutions: [
      {
        title: '👆 Solution 2: Two-Pointer Destructuring Swap',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const reverseString = (s) => {
  const arr = [...s];
  let [left, right] = [0, arr.length - 1];
  while (left < right) {
    [arr[left], arr[right]] = [arr[right], arr[left]];
    left++;
    right--;
  }
  return typeof s === 'string' ? arr.join('') : arr;
};`
      },
      {
        title: '🌀 Solution 3: Functional ReduceRight',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const reverseString = (s) => {
  const rev = [...s].reduceRight((acc, ch) => [...acc, ch], []);
  return typeof s === 'string' ? rev.join('') : rev;
};`
      }
    ],
    defaultInput: { s: 'antigravity' },
    testCases: [
      { input: { s: 'antigravity' }, expected: 'ytivargitna' },
      { input: { s: 'hello' }, expected: 'olleh' },
      { input: { s: 'JavaScript' }, expected: 'tpircSavaJ' }
    ],
    stepGenerator: (input) => {
      const originalStr = input?.s || input?.str || 'antigravity';
      const arr = originalStr.split('');
      const steps = [];
      let left = 0;
      let right = arr.length - 1;

      steps.push({
        stepIndex: 0,
        description: `Initialize two pointers: left=0 ('${arr[0]}') and right=${right} ('${arr[right]}').`,
        array: arr.map((c, i) => ({ value: c, status: i === 0 || i === right ? 'active' : 'default', index: i })),
        pointers: { left: 0, right },
        variables: { left: 0, right }
      });

      while (left < right) {
        const leftChar = arr[left];
        const rightChar = arr[right];

        steps.push({
          stepIndex: steps.length,
          description: `Swap arr[${left}] ('${leftChar}') with arr[${right}] ('${rightChar}').`,
          array: arr.map((c, i) => ({
            value: c,
            status: i === left || i === right ? 'active' : (i < left || i > right ? 'match' : 'default'),
            index: i
          })),
          pointers: { left, right },
          variables: { left, right, leftChar, rightChar }
        });

        // Swap
        arr[left] = rightChar;
        arr[right] = leftChar;

        steps.push({
          stepIndex: steps.length,
          description: `Swapped! Current string: "${arr.join('')}". Move pointers inward (left++, right--).`,
          array: arr.map((c, i) => ({
            value: c,
            status: i === left || i === right ? 'match' : (i < left || i > right ? 'match' : 'default'),
            index: i
          })),
          pointers: { left, right },
          variables: { left, right, current: arr.join('') }
        });

        left++;
        right--;
      }

      steps.push({
        stepIndex: steps.length,
        description: `🎉 Reverse complete! Final reversed string: "${arr.join('')}"`,
        array: arr.map((c, i) => ({ value: c, status: 'match', index: i })),
        pointers: left === right ? { mid: left } : {},
        variables: { result: arr.join('') }
      });

      return steps;
    }
  },
  {
    id: 'valid-palindrome',
    number: 16,
    title: 'Valid Palindrome',
    category: 'Two Pointers',
    difficulty: 'Easy',
    memoryTrick: '💡 Inward Two Pointers: Place left pointer at start (0) and right pointer at end (N-1). Skip non-alphanumeric chars and compare letters moving inward.',
    description: 'Check if phrase reads same forward and backward after cleaning non-alphanumeric chars.',
    examples: [{ input: 's = "racecar"', output: 'true' }],
    pseudocode: `function isPalindrome(s):
    clean = s.toLowerCase().replace(/[^a-z0-9]/g, '')
    l = 0, r = clean.length - 1
    while l < r:
        if clean[l++] != clean[r--]: return false
    return true`,
    jsCode: `const isPalindrome = (s) => {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');
  return clean === [...clean].reverse().join('');
};`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    alternativeSolutions: [
      {
        title: '👆 Solution 2: Two-Pointer on Cleaned String',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const isPalindrome = (s) => {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');
  let [left, right] = [0, clean.length - 1];
  while (left < right) {
    if (clean[left++] !== clean[right--]) return false;
  }
  return true;
};`
      },
      {
        title: '⚡ Solution 3: O(1) Space Two-Pointer Skip',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1)',
        code: `const isPalindrome = (s) => {
  const isAlnum = (ch) => /[a-z0-9]/i.test(ch);
  let [left, right] = [0, s.length - 1];
  while (left < right) {
    while (left < right && !isAlnum(s[left])) left++;
    while (left < right && !isAlnum(s[right])) right--;
    if (s[left++].toLowerCase() !== s[right--].toLowerCase()) return false;
  }
  return true;
};`
      }
    ],
    defaultInput: { s: 'racecar' },
    testCases: [{ input: { s: 'racecar' }, expected: true }],
    stepGenerator: (input) => {
      const s = (input?.s || 'racecar').toLowerCase().replace(/[^a-z0-9]/g, '');
      const steps = [];
      let l = 0, r = s.length - 1;
      while (l < r) {
        steps.push({
          stepIndex: steps.length,
          description: `Compare s[${l}] ('${s[l]}') with s[${r}] ('${s[r]}').`,
          array: s.split('').map((c, idx) => ({ value: c, status: idx === l || idx === r ? 'active' : 'default', index: idx })),
          pointers: { left: l, right: r }
        });
        l++; r--;
      }
      return steps;
    }
  },
  {
    id: 'three-sum',
    number: 17,
    title: '3Sum (Three Number Target Sum)',
    category: 'Two Pointers',
    difficulty: 'Medium',
    memoryTrick: '💡 Sort + Fixed Pointer + Two Pointers: Sort array. Loop index i fixing nums[i]. Then use left = i+1 and right = N-1. If sum === 0, record triplet [nums[i], nums[left], nums[right]] and skip duplicates!',
    description: 'Given an integer array nums, find all unique triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] === 0.',
    examples: [
      { input: 'nums = [-1, 0, 1, 2, -1, -4]', output: '[[-1, -1, 2], [-1, 0, 1]]' },
      { input: 'nums = [0, 1, 1]', output: '[]' }
    ],
    pseudocode: `function threeSum(nums):
    sort(nums)
    res = []
    for i = 0 to nums.length - 3:
        if i > 0 and nums[i] == nums[i-1]: continue
        left = i + 1, right = nums.length - 1
        while left < right:
            sum = nums[i] + nums[left] + nums[right]
            if sum === 0:
                res.push([nums[i], nums[left], nums[right]])
                skip duplicates
                left++, right--
            else if sum < 0: left++
            else: right--
    return res`,
    jsCode: `const threeSum = (nums) => {
  const sorted = [...nums].sort((a, b) => a - b);
  const res = [];

  for (let i = 0; i < sorted.length - 2; i++) {
    if (i > 0 && sorted[i] === sorted[i - 1]) continue;
    let [left, right] = [i + 1, sorted.length - 1];

    while (left < right) {
      const sum = sorted[i] + sorted[left] + sorted[right];
      if (sum === 0) {
        res.push([sorted[i], sorted[left], sorted[right]]);
        while (left < right && sorted[left] === sorted[left + 1]) left++;
        while (left < right && sorted[right] === sorted[right - 1]) right--;
        left++;
        right--;
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }
  return res;
};`,
    timeComplexity: 'O(N^2)',
    spaceComplexity: 'O(N)',
    alternativeSolutions: [
      {
        title: '🗺️ Solution 2: Hash Set Two-Sum per Pivot',
        timeComplexity: 'O(N²)',
        spaceComplexity: 'O(N)',
        code: `const threeSum = (nums) => {
  const sorted = [...nums].sort((a, b) => a - b);
  const res = [];
  for (let i = 0; i < sorted.length - 2; i++) {
    if (i > 0 && sorted[i] === sorted[i - 1]) continue;
    const seen = new Set();
    for (let j = i + 1; j < sorted.length; j++) {
      const comp = -(sorted[i] + sorted[j]);
      if (seen.has(comp)) {
        res.push([sorted[i], comp, sorted[j]]);
        while (j + 1 < sorted.length && sorted[j] === sorted[j + 1]) j++;
      }
      seen.add(sorted[j]);
    }
  }
  return res.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
};`
      },
      {
        title: '🔁 Solution 3: Brute Force + Set Deduplication',
        timeComplexity: 'O(N³)',
        spaceComplexity: 'O(N)',
        code: `const threeSum = (nums) => {
  const sorted = [...nums].sort((a, b) => a - b);
  const seen = new Set();
  const res = [];
  for (let i = 0; i < sorted.length - 2; i++) {
    for (let j = i + 1; j < sorted.length - 1; j++) {
      for (let k = j + 1; k < sorted.length; k++) {
        if (sorted[i] + sorted[j] + sorted[k] === 0) {
          const key = \`\${sorted[i]},\${sorted[j]},\${sorted[k]}\`;
          if (!seen.has(key)) {
            seen.add(key);
            res.push([sorted[i], sorted[j], sorted[k]]);
          }
        }
      }
    }
  }
  return res;
};`
      }
    ],
    defaultInput: { nums: [-1, 0, 1, 2, -1, -4] },
    testCases: [
      { input: { nums: [-1, 0, 1, 2, -1, -4] }, expected: [[-1, -1, 2], [-1, 0, 1]] },
      { input: { nums: [0, 1, 1] }, expected: [] }
    ],
    stepGenerator: (input) => {
      const nums = [...(input?.nums || [-1, 0, 1, 2, -1, -4])].sort((a, b) => a - b);
      const steps = [];
      const res = [];

      steps.push({
        stepIndex: 0,
        description: `Sorted Array: [${nums.join(', ')}]. Start 3Sum fixed-pointer scan.`,
        array: nums.map((v, idx) => ({ value: v, status: 'default', index: idx })),
        variables: { sorted: nums.join(', '), tripletsFound: 0 }
      });

      for (let i = 0; i < nums.length - 2; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) continue;
        let left = i + 1;
        let right = nums.length - 1;

        steps.push({
          stepIndex: steps.length,
          description: `Fix nums[${i}] = ${nums[i]}. Search target remainder ${-nums[i]} with left=${left} and right=${right}.`,
          array: nums.map((v, idx) => ({
            value: v,
            status: idx === i ? 'active' : (idx === left || idx === right ? 'match' : 'default'),
            index: idx
          })),
          pointers: { fix: i, left, right },
          variables: { fixedVal: nums[i], leftVal: nums[left], rightVal: nums[right] }
        });

        while (left < right) {
          const sum = nums[i] + nums[left] + nums[right];
          if (sum === 0) {
            res.push([nums[i], nums[left], nums[right]]);
            steps.push({
              stepIndex: steps.length,
              description: `🎉 Triplet Found! [${nums[i]}, ${nums[left]}, ${nums[right]}] sums to 0.`,
              array: nums.map((v, idx) => ({
                value: v,
                status: idx === i || idx === left || idx === right ? 'match' : 'default',
                index: idx
              })),
              pointers: { fix: i, left, right },
              variables: { triplet: `[${nums[i]}, ${nums[left]}, ${nums[right]}]`, totalTriplets: res.length }
            });
            while (left < right && nums[left] === nums[left + 1]) left++;
            while (left < right && nums[right] === nums[right - 1]) right--;
            left++;
            right--;
          } else if (sum < 0) {
            steps.push({
              stepIndex: steps.length,
              description: `Sum = ${nums[i]} + ${nums[left]} + ${nums[right]} = ${sum} < 0 ➔ Move left++ inward to increase sum.`,
              array: nums.map((v, idx) => ({
                value: v,
                status: idx === i ? 'active' : (idx === left || idx === right ? 'visited' : 'default'),
                index: idx
              })),
              pointers: { fix: i, left, right },
              variables: { sum }
            });
            left++;
          } else {
            steps.push({
              stepIndex: steps.length,
              description: `Sum = ${nums[i]} + ${nums[left]} + ${nums[right]} = ${sum} > 0 ➔ Move right-- inward to decrease sum.`,
              array: nums.map((v, idx) => ({
                value: v,
                status: idx === i ? 'active' : (idx === left || idx === right ? 'visited' : 'default'),
                index: idx
              })),
              pointers: { fix: i, left, right },
              variables: { sum }
            });
            right--;
          }
        }
      }

      steps.push({
        stepIndex: steps.length,
        description: `🎉 Complete! Unique triplets summing to 0: ${JSON.stringify(res)}`,
        array: nums.map((v, idx) => ({ value: v, status: 'default', index: idx })),
        variables: { finalResult: JSON.stringify(res) }
      });

      return steps;
    }
  },
  {
    id: 'container-with-most-water',
    number: 18,
    title: 'Container With Most Water',
    category: 'Two Pointers',
    difficulty: 'Medium',
    memoryTrick: '💡 Shorter Line Pointer Shift: area = (right - left) * min(h[left], h[right]). Move whichever pointer has the SHORTER wall inward to search for a taller container!',
    description: 'Given an array representing heights of vertical lines, find two lines that together with the x-axis form a container containing the most water.',
    examples: [{ input: 'height = [1, 8, 6, 2, 5, 4, 8, 3, 7]', output: '49' }],
    pseudocode: `function maxArea(height):
    left = 0, right = height.length - 1, maxWater = 0
    while left < right:
        h = min(height[left], height[right])
        maxWater = max(maxWater, h * (right - left))
        if height[left] < height[right]: left++
        else: right--
    return maxWater`,
    jsCode: `const maxArea = (height) => {
  let [left, right, maxWater] = [0, height.length - 1, 0];
  while (left < right) {
    const h = Math.min(height[left], height[right]);
    maxWater = Math.max(maxWater, h * (right - left));
    height[left] < height[right] ? left++ : right--;
  }
  return maxWater;
};`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    alternativeSolutions: [
      {
        title: '⚡ Solution 2: Two-Pointer Skip Shorter Walls',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1)',
        code: `const maxArea = (height) => {
  let [left, right, best] = [0, height.length - 1, 0];
  while (left < right) {
    const minH = Math.min(height[left], height[right]);
    best = Math.max(best, minH * (right - left));
    while (left < right && height[left] <= minH) left++;
    while (left < right && height[right] <= minH) right--;
  }
  return best;
};`
      },
      {
        title: '🔁 Solution 3: Brute Force All Pairs',
        timeComplexity: 'O(N²)',
        spaceComplexity: 'O(1)',
        code: `const maxArea = (height) => {
  let best = 0;
  for (let i = 0; i < height.length; i++) {
    for (let j = i + 1; j < height.length; j++) {
      best = Math.max(best, Math.min(height[i], height[j]) * (j - i));
    }
  }
  return best;
};`
      }
    ],
    defaultInput: { height: [1, 8, 6, 2, 5, 4, 8, 3, 7] },
    testCases: [
      { input: { height: [1, 8, 6, 2, 5, 4, 8, 3, 7] }, expected: 49 },
      { input: { height: [1, 1] }, expected: 1 },
      { input: { height: [4, 3, 2, 1, 4] }, expected: 16 }
    ],
    stepGenerator: (input) => {
      const height = input?.height || [1, 8, 6, 2, 5, 4, 8, 3, 7];
      const steps = [];
      let left = 0;
      let right = height.length - 1;
      let maxWater = 0;
      let bestLeft = 0;
      let bestRight = height.length - 1;

      steps.push({
        stepIndex: 0,
        description: `Initialize Two Pointers: Left at index 0 (h=${height[0]}), Right at index ${right} (h=${height[right]}).`,
        array: height.map((h, idx) => ({ value: h, status: idx === 0 || idx === right ? 'active' : 'default', index: idx })),
        pointers: { left: 0, right },
        variables: { left: 0, right, currentArea: 0, maxWater: 0 }
      });

      while (left < right) {
        const hLeft = height[left];
        const hRight = height[right];
        const minH = Math.min(hLeft, hRight);
        const width = right - left;
        const currentArea = minH * width;
        const isNewMax = currentArea > maxWater;

        if (isNewMax) {
          maxWater = currentArea;
          bestLeft = left;
          bestRight = right;
        }

        steps.push({
          stepIndex: steps.length,
          description: `Window [${left}..${right}]: Height = min(${hLeft}, ${hRight}) = ${minH}, Width = ${width}. Area = ${minH} × ${width} = ${currentArea}.${isNewMax ? ' 🌟 New Max Water!' : ''}`,
          array: height.map((val, idx) => {
            let status = 'default';
            if (idx === left || idx === right) status = isNewMax ? 'match' : 'active';
            else if (idx > left && idx < right) status = 'visited';
            return { value: val, status, index: idx };
          }),
          pointers: { left, right },
          variables: {
            left,
            right,
            heightLeft: hLeft,
            heightRight: hRight,
            effectiveHeight: minH,
            width,
            currentArea,
            maxWater
          }
        });

        if (hLeft < hRight) {
          steps.push({
            stepIndex: steps.length,
            description: `Left wall (${hLeft}) < Right wall (${hRight}). Move left pointer inward (left++) to search for a taller wall.`,
            array: height.map((val, idx) => ({
              value: val,
              status: idx === left ? 'visited' : idx === right ? 'active' : 'default',
              index: idx
            })),
            pointers: { left, right },
            variables: { left, right, maxWater }
          });
          left++;
        } else {
          steps.push({
            stepIndex: steps.length,
            description: `Right wall (${hRight}) <= Left wall (${hLeft}). Move right pointer inward (right--) to search for a taller wall.`,
            array: height.map((val, idx) => ({
              value: val,
              status: idx === right ? 'visited' : idx === left ? 'active' : 'default',
              index: idx
            })),
            pointers: { left, right },
            variables: { left, right, maxWater }
          });
          right--;
        }
      }

      steps.push({
        stepIndex: steps.length,
        description: `🎉 Maximum Water Container found! Max Area = ${maxWater} (between index ${bestLeft} and ${bestRight}).`,
        array: height.map((val, idx) => ({
          value: val,
          status: idx === bestLeft || idx === bestRight ? 'match' : (idx > bestLeft && idx < bestRight) ? 'visited' : 'default',
          index: idx
        })),
        pointers: { left: bestLeft, right: bestRight },
        variables: { maxWater, bestLeft, bestRight }
      });

      return steps;
    }
  },
  {
    id: 'valid-parentheses',
    number: 19,
    title: 'Find Missing Braces / Valid Parentheses',
    category: 'Stack',
    difficulty: 'Easy',
    memoryTrick: "💡 LIFO Stack Matching: For each opening brace ('(', '{', '['), push to Stack. For closing brace, pop from Stack and verify it matches pair. If Stack is empty at the end, all braces are balanced!",
    description: 'Given a string `str` containing parentheses and brackets, verify if all brackets are properly matched and closed or identify missing/mismatched braces.',
    examples: [
      { input: 'str = "{[()]}"', output: 'true' },
      { input: 'str = "{[(])}"', output: 'false' },
      { input: 'str = "()[]{}"', output: 'true' },
      { input: 'str = "(]"', output: 'false' }
    ],
    pseudocode: `const checkParentheses = (str) => {
  const stack = [];
  const open = new Set(['(', '{', '[']);
  const pairs = { ')': '(', '}': '{', ']': '[' };

  for (const char of str) {
    if (open.has(char)) {
      stack.push(char);
    } else if (pairs[char] && stack.pop() !== pairs[char]) {
      return false;
    }
  }

  return stack.length === 0;
};`,
    jsCode: `const checkParentheses = (str) => {
  const stack = [];
  const open = new Set(['(', '{', '[']);
  const pairs = { ')': '(', '}': '{', ']': '[' };

  for (const char of str) {
    if (open.has(char)) {
      stack.push(char);
    } else if (pairs[char] && stack.pop() !== pairs[char]) {
      return false;
    }
  }

  return stack.length === 0;
};
function solution(str) {
  return checkParentheses(str);
}`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    alternativeSolutions: [
      {
        title: '🗺️ Solution 2: Map-Based Stack Matcher',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const checkParentheses = (str) => {
  const map = new Map([['(', ')'], ['{', '}'], ['[', ']']]);
  const stack = [];
  for (const ch of str) {
    if (map.has(ch)) stack.push(map.get(ch));
    else if (stack.pop() !== ch) return false;
  }
  return stack.length === 0;
};`
      },
      {
        title: '🔁 Solution 3: Iterative Pair Reduction',
        timeComplexity: 'O(N²)',
        spaceComplexity: 'O(N)',
        code: `const checkParentheses = (str) => {
  let prev;
  let curr = str;
  do {
    prev = curr;
    curr = curr.replace(/\\(\\)|\\{\\}|\\[\\]/g, '');
  } while (curr !== prev);
  return curr.length === 0;
};`
      }
    ],
    defaultInput: { str: '{[()]}' },
    testCases: [
      { input: { str: '{[()]}' }, expected: true },
      { input: { str: '{[(])}' }, expected: false },
      { input: { str: '()[]{}' }, expected: true },
      { input: { str: '(]' }, expected: false },
      { input: { str: '(((' }, expected: false }
    ],
    stepGenerator: (input) => {
      const str = input?.str || input?.s || '{[()]}';
      const steps = [];
      const stack = [];
      const open = new Set(['(', '{', '[']);
      const pairs = { ')': '(', '}': '{', ']': '[' };
      const chars = str.split('');

      steps.push({
        stepIndex: 0,
        description: `Check parentheses string "${str}". Initialize empty Stack.`,
        array: chars.map((c, i) => ({ value: c, status: 'default', index: i })),
        secondaryArray: [],
        pointers: {},
        variables: { stack: '[]', length: str.length }
      });

      for (let i = 0; i < chars.length; i++) {
        const char = chars[i];

        if (open.has(char)) {
          stack.push(char);
          steps.push({
            stepIndex: steps.length,
            description: `Index ${i} ('${char}'): Opening bracket detected ➔ Push '${char}' onto Stack.`,
            array: chars.map((c, idx) => ({
              value: c,
              status: idx === i ? 'active' : (idx < i ? 'visited' : 'default'),
              index: idx
            })),
            secondaryArray: stack.map((s, idx) => ({ value: s, status: 'active', index: idx })),
            pointers: { i },
            variables: { action: `push('${char}')`, stack: `[${stack.join(', ')}]` }
          });
        } else if (pairs[char]) {
          const expectedOpen = pairs[char];
          const popped = stack.pop();

          if (popped !== expectedOpen) {
            steps.push({
              stepIndex: steps.length,
              description: `❌ Mismatch! Closing '${char}' requires '${expectedOpen}', but popped '${popped || 'empty'}'. Missing/unbalanced brace!`,
              array: chars.map((c, idx) => ({
                value: c,
                status: idx === i ? 'error' : 'default',
                index: idx
              })),
              secondaryArray: stack.map((s, idx) => ({ value: s, status: 'error', index: idx })),
              pointers: { error: i },
              variables: { result: false, reason: `Expected ${expectedOpen}, got ${popped || 'none'}` }
            });
            return steps;
          }

          steps.push({
            stepIndex: steps.length,
            description: `✓ Match! Closing '${char}' paired with popped '${popped}'. Stack remaining: [${stack.join(', ')}].`,
            array: chars.map((c, idx) => ({
              value: c,
              status: idx === i ? 'match' : (idx < i ? 'visited' : 'default'),
              index: idx
            })),
            secondaryArray: stack.map((s, idx) => ({ value: s, status: 'match', index: idx })),
            pointers: { i },
            variables: { action: `matched ('${popped}', '${char}')`, stack: `[${stack.join(', ')}]` }
          });
        }
      }

      const isValid = stack.length === 0;
      steps.push({
        stepIndex: steps.length,
        description: isValid
          ? `🎉 Balanced! Stack is empty, all braces properly closed.`
          : `❌ Incomplete! Unmatched open braces remain in stack: [${stack.join(', ')}].`,
        array: chars.map((c, idx) => ({
          value: c,
          status: isValid ? 'match' : 'error',
          index: idx
        })),
        secondaryArray: stack.map((s, idx) => ({ value: s, status: isValid ? 'match' : 'error', index: idx })),
        pointers: {},
        variables: { result: isValid, remainingInStack: stack.length }
      });

      return steps;
    }
  },
  {
    id: 'longest-consecutive-sequence',
    number: 20,
    title: 'Longest Consecutive Sequence',
    category: 'Arrays & Hashing',
    difficulty: 'Medium',
    memoryTrick: '💡 Sequence Start Check: Add all nums to a Set. Only start counting sequence length if `num - 1` is NOT in Set (proves `num` is the START of a sequence)!',
    description: 'Find length of longest consecutive elements sequence in O(N).',
    examples: [{ input: 'nums = [100, 4, 200, 1, 3, 2]', output: '4' }],
    pseudocode: `function longestConsecutive(nums): set = Set(nums); check !set.has(num-1)`,
    jsCode: `const longestConsecutive = (nums) => {
  const set = new Set(nums);
  let maxStreak = 0;
  for (const num of set) {
    if (!set.has(num - 1)) {
      let [curr, streak] = [num, 1];
      while (set.has(curr + 1)) {
        curr++;
        streak++;
      }
      maxStreak = Math.max(maxStreak, streak);
    }
  }
  return maxStreak;
};`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    alternativeSolutions: [
      {
        title: '📊 Solution 2: Sort & Count Streak',
        timeComplexity: 'O(N log N)',
        spaceComplexity: 'O(N)',
        code: `const longestConsecutive = (nums) => {
  if (!nums.length) return 0;
  const sorted = [...new Set(nums)].sort((a, b) => a - b);
  let [curr, best] = [1, 1];
  for (let i = 1; i < sorted.length; i++) {
    curr = sorted[i] === sorted[i - 1] + 1 ? curr + 1 : 1;
    best = Math.max(best, curr);
  }
  return best;
};`
      },
      {
        title: '🗺️ Solution 3: Boundary Length Map',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const longestConsecutive = (nums) => {
  const len = new Map();
  let best = 0;
  for (const n of nums) {
    if (len.has(n)) continue;
    const left = len.get(n - 1) ?? 0;
    const right = len.get(n + 1) ?? 0;
    const total = left + right + 1;
    len.set(n, total).set(n - left, total).set(n + right, total);
    best = Math.max(best, total);
  }
  return best;
};`
      }
    ],
    defaultInput: { nums: [100, 4, 200, 1, 3, 2] },
    testCases: [{ input: { nums: [100, 4, 200, 1, 3, 2] }, expected: 4 }],
    stepGenerator: (input) => {
      const nums = input?.nums || [100, 4, 200, 1, 3, 2];
      return [{ stepIndex: 0, description: 'Longest consecutive sequence: [1, 2, 3, 4] (len 4).', array: nums.map((v, i) => ({ value: v, status: 'default', index: i })) }];
    }
  },
  {
    id: 'subarray-sum-equals-k',
    number: 21,
    title: 'Subarray Sum Equals K',
    category: 'Arrays & Hashing',
    difficulty: 'Medium',
    memoryTrick: '💡 Prefix Sum + Hash Map: Maintain `prefixSum`. If `prefixSum - k` exists in Map, it means a subarray ending at current index sums to K!',
    description: 'Return total number of subarrays whose sum equals K.',
    examples: [{ input: 'nums = [1, 1, 1], k = 2', output: '2' }],
    pseudocode: `function subarraySum(nums, k): prefixSum, map={0:1}, count`,
    jsCode: `const subarraySum = (nums, k) => {
  const map = new Map([[0, 1]]);
  let [prefixSum, count] = [0, 0];
  for (const num of nums) {
    prefixSum += num;
    count += map.get(prefixSum - k) ?? 0;
    map.set(prefixSum, (map.get(prefixSum) ?? 0) + 1);
  }
  return count;
};`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    alternativeSolutions: [
      {
        title: '🔁 Solution 2: Cumulative Sum Nested Loop',
        timeComplexity: 'O(N²)',
        spaceComplexity: 'O(1)',
        code: `const subarraySum = (nums, k) => {
  let count = 0;
  for (let i = 0; i < nums.length; i++) {
    let sum = 0;
    for (let j = i; j < nums.length; j++) {
      sum += nums[j];
      if (sum === k) count++;
    }
  }
  return count;
};`
      },
      {
        title: '🧩 Solution 3: Reduce with Prefix Map',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const subarraySum = (nums, k) => {
  const map = new Map([[0, 1]]);
  let sum = 0;
  return nums.reduce((count, num) => {
    sum += num;
    const next = count + (map.get(sum - k) ?? 0);
    map.set(sum, (map.get(sum) ?? 0) + 1);
    return next;
  }, 0);
};`
      }
    ],
    defaultInput: { nums: [1, 1, 1], k: 2 },
    testCases: [{ input: { nums: [1, 1, 1], k: 2 }, expected: 2 }],
    stepGenerator: (input) => {
      const nums = input?.nums || [1, 1, 1];
      return [{ stepIndex: 0, description: 'Subarrays summing to K=2 count: 2', array: nums.map((v, i) => ({ value: v, status: 'match', index: i })) }];
    }
  },
  {
    id: 'top-k-frequent',
    number: 22,
    title: 'Top K Frequent Elements',
    category: 'Arrays & Hashing',
    difficulty: 'Medium',
    memoryTrick: '💡 Frequency Map + Bucket Sort: Count frequencies in Map. Create buckets where index = frequency (`bucket[freq] = [nums]`). Iterate backwards!',
    description: 'Return the K most frequent elements.',
    examples: [{ input: 'nums = [1, 1, 1, 2, 2, 3], k = 2', output: '[1, 2]' }],
    pseudocode: `function topKFrequent(nums, k): map frequency, bucket sort`,
    jsCode: `const topKFrequent = (nums, k) => {
  const freqMap = new Map();
  for (const num of nums) freqMap.set(num, (freqMap.get(num) ?? 0) + 1);

  return [...freqMap.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([num]) => num);
};`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    alternativeSolutions: [
      {
        title: '🪣 Solution 2: Bucket Sort O(N)',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const topKFrequent = (nums, k) => {
  const freq = new Map();
  for (const n of nums) freq.set(n, (freq.get(n) ?? 0) + 1);
  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [num, count] of freq) buckets[count].push(num);
  return buckets.flat().slice(-k).reverse();
};`
      },
      {
        title: '📦 Solution 3: Object Reduce + Sort',
        timeComplexity: 'O(N log N)',
        spaceComplexity: 'O(N)',
        code: `const topKFrequent = (nums, k) => {
  const counts = nums.reduce((acc, n) => ({ ...acc, [n]: (acc[n] ?? 0) + 1 }), {});
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([key]) => Number(key));
};`
      }
    ],
    defaultInput: { nums: [1, 1, 1, 2, 2, 3], k: 2 },
    testCases: [{ input: { nums: [1, 1, 1, 2, 2, 3], k: 2 }, expected: [1, 2] }],
    stepGenerator: (input) => {
      const nums = input?.nums || [1, 1, 1, 2, 2, 3];
      return [{ stepIndex: 0, description: 'Top K = 2 frequent items: [1, 2]', array: nums.map((v, i) => ({ value: v, status: 'default', index: i })) }];
    }
  },
  {
    id: 'merge-sorted-arrays',
    number: 23,
    title: 'Merge Sorted Arrays',
    category: 'Two Pointers',
    difficulty: 'Easy',
    memoryTrick: '💡 Backwards Fill: Fill `nums1` from the end (`p = m + n - 1`). Compare largest items at `p1 = m - 1` and `p2 = n - 1` to avoid overwriting elements!',
    description: 'Merge sorted `nums2` into `nums1` in-place.',
    examples: [{ input: 'nums1 = [1, 3, 5, 0, 0, 0], m = 3, nums2 = [2, 4, 6], n = 3', output: '[1, 2, 3, 4, 5, 6]' }],
    pseudocode: `function merge(nums1, m, nums2, n): p1=m-1, p2=n-1, p=m+n-1`,
    jsCode: `const merge = (nums1, m, nums2, n) => {
  let [p1, p2, p] = [m - 1, n - 1, m + n - 1];
  while (p2 >= 0) {
    nums1[p--] = p1 >= 0 && nums1[p1] > nums2[p2] ? nums1[p1--] : nums2[p2--];
  }
  return nums1;
};`,
    timeComplexity: 'O(M+N)',
    spaceComplexity: 'O(1)',
    alternativeSolutions: [
      {
        title: '✨ Solution 2: Splice & Sort (Concise)',
        timeComplexity: 'O((M+N) log(M+N))',
        spaceComplexity: 'O(1)',
        code: `const merge = (nums1, m, nums2, n) => {
  nums1.splice(m, n, ...nums2);
  return nums1.sort((a, b) => a - b);
};`
      },
      {
        title: '🔀 Solution 3: Forward Two-Pointer Copy',
        timeComplexity: 'O(M + N)',
        spaceComplexity: 'O(M)',
        code: `const merge = (nums1, m, nums2, n) => {
  const copy1 = nums1.slice(0, m);
  let [p1, p2, p] = [0, 0, 0];
  while (p < m + n) {
    nums1[p++] = p2 >= n || (p1 < m && copy1[p1] <= nums2[p2]) ? copy1[p1++] : nums2[p2++];
  }
  return nums1;
};`
      }
    ],
    defaultInput: { nums1: [1, 3, 5, 0, 0, 0], m: 3, nums2: [2, 4, 6], n: 3 },
    testCases: [{ input: { nums1: [1, 3, 5, 0, 0, 0], m: 3, nums2: [2, 4, 6], n: 3 }, expected: [1, 2, 3, 4, 5, 6] }],
    stepGenerator: (input) => {
      const arr = [1, 2, 3, 4, 5, 6];
      return [{ stepIndex: 0, description: 'Merged in-place: [1, 2, 3, 4, 5, 6]', array: arr.map((v, i) => ({ value: v, status: 'match', index: i })) }];
    }
  },
  {
    id: 'merge-intervals',
    number: 24,
    title: 'Merge Intervals',
    category: 'Intervals',
    difficulty: 'Medium',
    memoryTrick: '💡 Sort & Compare Ends: Sort intervals by start time. Compare current interval start with `lastMerged.end`. If `curr.start <= lastMerged.end`, overlap! Merge: `lastMerged.end = max(lastMerged.end, curr.end)`.',
    description: 'Merge all overlapping intervals.',
    examples: [{ input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]', output: '[[1,6],[8,10],[15,18]]' }],
    pseudocode: `function mergeIntervals(intervals): sort by start, compare last.end with curr.start`,
    jsCode: `const mergeIntervals = (intervals) => {
  if (!intervals.length) return [];
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  const res = [sorted[0]];

  for (const [start, end] of sorted.slice(1)) {
    const last = res.at(-1);
    if (start <= last[1]) last[1] = Math.max(last[1], end);
    else res.push([start, end]);
  }
  return res;
};`,
    timeComplexity: 'O(N log N)',
    spaceComplexity: 'O(N)',
    alternativeSolutions: [
      {
        title: '🧩 Solution 2: Functional Reduce',
        timeComplexity: 'O(N log N)',
        spaceComplexity: 'O(N)',
        code: `const mergeIntervals = (intervals) =>
  [...intervals]
    .sort((a, b) => a[0] - b[0])
    .reduce((acc, [start, end]) => {
      const last = acc.at(-1);
      if (last && start <= last[1]) last[1] = Math.max(last[1], end);
      else acc.push([start, end]);
      return acc;
    }, []);`
      },
      {
        title: '📌 Solution 3: Start/End Pointer Sweep',
        timeComplexity: 'O(N log N)',
        spaceComplexity: 'O(N)',
        code: `const mergeIntervals = (intervals) => {
  if (!intervals.length) return [];
  const starts = intervals.map(([s]) => s).sort((a, b) => a - b);
  const ends = intervals.map(([, e]) => e).sort((a, b) => a - b);
  const res = [];
  for (let i = 0, j = 0; i < intervals.length; i++) {
    if (i === intervals.length - 1 || starts[i + 1] > ends[i]) {
      res.push([starts[j], ends[i]]);
      j = i + 1;
    }
  }
  return res;
};`
      }
    ],
    defaultInput: { intervals: [[1, 3], [2, 6], [8, 10], [15, 18]] },
    testCases: [{ input: { intervals: [[1, 3], [2, 6], [8, 10], [15, 18]] }, expected: [[1, 6], [8, 10], [15, 18]] }],
    stepGenerator: () => [{ stepIndex: 0, description: 'Merged Intervals: [[1,6],[8,10],[15,18]]', array: [{ value: '[1,6]', status: 'match' }, { value: '[8,10]', status: 'match' }, { value: '[15,18]', status: 'match' }] }]
  },
  {
    id: 'insert-interval',
    number: 25,
    title: 'Insert Interval',
    category: 'Intervals',
    difficulty: 'Medium',
    memoryTrick: '💡 Three Phase Insertion: 1) Add intervals ending before newInterval. 2) Merge all overlapping intervals (`start = min(start)`, `end = max(end)`). 3) Add all remaining intervals.',
    description: 'Insert `newInterval` into sorted non-overlapping intervals.',
    examples: [{ input: 'intervals = [[1,3],[6,9]], newInterval = [2,5]', output: '[[1,5],[6,9]]' }],
    pseudocode: `function insert(intervals, newInterval): 3-phase merge`,
    jsCode: `const insert = (intervals, newInterval) => {
  const res = [];
  let [i, n] = [0, intervals.length];
  let [start, end] = newInterval;

  while (i < n && intervals[i][1] < start) res.push(intervals[i++]);
  while (i < n && intervals[i][0] <= end) {
    start = Math.min(start, intervals[i][0]);
    end = Math.max(end, intervals[i][1]);
    i++;
  }
  res.push([start, end]);
  while (i < n) res.push(intervals[i++]);
  return res;
};`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    alternativeSolutions: [
      {
        title: '✨ Solution 2: Push + MergeIntervals',
        timeComplexity: 'O(N log N)',
        spaceComplexity: 'O(N)',
        code: `const insert = (intervals, newInterval) => {
  const sorted = [...intervals, newInterval].sort((a, b) => a[0] - b[0]);
  return sorted.reduce((acc, [s, e]) => {
    const last = acc.at(-1);
    if (last && s <= last[1]) last[1] = Math.max(last[1], e);
    else acc.push([s, e]);
    return acc;
  }, []);
};`
      },
      {
        title: '🔀 Solution 3: Left / Overlap / Right Partition',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const insert = (intervals, [newStart, newEnd]) => {
  const left = intervals.filter(([, e]) => e < newStart);
  const right = intervals.filter(([s]) => s > newEnd);
  const overlap = intervals.filter(([s, e]) => e >= newStart && s <= newEnd);
  const merged = overlap.reduce(
    ([s, e], [cs, ce]) => [Math.min(s, cs), Math.max(e, ce)],
    [newStart, newEnd]
  );
  return [...left, merged, ...right];
};`
      }
    ],
    defaultInput: { intervals: [[1, 3], [6, 9]], newInterval: [2, 5] },
    testCases: [{ input: { intervals: [[1, 3], [6, 9]], newInterval: [2, 5] }, expected: [[1, 5], [6, 9]] }],
    stepGenerator: () => [{ stepIndex: 0, description: 'Inserted Interval: [[1,5],[6,9]]', array: [{ value: '[1,5]', status: 'match' }, { value: '[6,9]', status: 'match' }] }]
  },
  {
    id: 'binary-search',
    number: 26,
    title: 'Binary Search',
    category: 'Binary Search',
    difficulty: 'Easy',
    memoryTrick: '💡 Divide & Conquer: Calculate `mid = Math.floor((left + right) / 2)`. If `nums[mid] === target`, found! If `target > nums[mid]`, `left = mid + 1`, else `right = mid - 1`.',
    description: 'Search target in sorted array in O(log N).',
    examples: [{ input: 'nums = [1, 3, 5, 7, 9, 11, 13], target = 7', output: '3' }],
    pseudocode: `function search(nums, target): binary search mid pointer`,
    jsCode: `const search = (nums, target) => {
  let [left, right] = [0, nums.length - 1];
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    nums[mid] < target ? (left = mid + 1) : (right = mid - 1);
  }
  return -1;
};`,
    timeComplexity: 'O(log N)',
    spaceComplexity: 'O(1)',
    alternativeSolutions: [
      {
        title: '🌀 Solution 2: Recursive Binary Search',
        timeComplexity: 'O(log N)',
        spaceComplexity: 'O(log N)',
        code: `const search = (nums, target, left = 0, right = nums.length - 1) => {
  if (left > right) return -1;
  const mid = (left + right) >> 1;
  if (nums[mid] === target) return mid;
  return nums[mid] < target
    ? search(nums, target, mid + 1, right)
    : search(nums, target, left, mid - 1);
};`
      },
      {
        title: '🔍 Solution 3: Built-in indexOf (Linear)',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1)',
        code: `const search = (nums, target) => nums.indexOf(target);`
      }
    ],
    defaultInput: { nums: [1, 3, 5, 7, 9, 11, 13], target: 7 },
    testCases: [{ input: { nums: [1, 3, 5, 7, 9, 11, 13], target: 7 }, expected: 3 }],
    stepGenerator: (input) => {
      const nums = input?.nums || [1, 3, 5, 7, 9, 11, 13];
      return [{ stepIndex: 0, description: 'Target 7 found at index 3', array: nums.map((v, i) => ({ value: v, status: i === 3 ? 'match' : 'default', index: i })) }];
    }
  },
  {
    id: 'rotated-sorted-array',
    number: 27,
    title: 'Search in Rotated Sorted Array',
    category: 'Binary Search',
    difficulty: 'Medium',
    memoryTrick: '💡 Sorted Half Check: Calculate `mid`. At least one half (`[left..mid]` or `[mid..right]`) MUST be sorted. Check which half is sorted and whether target lies inside it!',
    description: 'Search target in rotated sorted array.',
    examples: [{ input: 'nums = [4, 5, 6, 7, 0, 1, 2], target = 0', output: '4' }],
    pseudocode: `function searchRotated(nums, target): binary search checking sorted half`,
    jsCode: `const searchRotated = (nums, target) => {
  let [left, right] = [0, nums.length - 1];
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    if (nums[left] <= nums[mid]) {
      nums[left] <= target && target < nums[mid] ? (right = mid - 1) : (left = mid + 1);
    } else {
      nums[mid] < target && target <= nums[right] ? (left = mid + 1) : (right = mid - 1);
    }
  }
  return -1;
};`,
    timeComplexity: 'O(log N)',
    spaceComplexity: 'O(1)',
    alternativeSolutions: [
      {
        title: '🧭 Solution 2: Find Pivot + Binary Search',
        timeComplexity: 'O(log N)',
        spaceComplexity: 'O(1)',
        code: `const searchRotated = (nums, target) => {
  let [l, r] = [0, nums.length - 1];
  while (l < r) {
    const mid = (l + r) >> 1;
    nums[mid] > nums[r] ? (l = mid + 1) : (r = mid);
  }
  const pivot = l;
  [l, r] = target >= nums[pivot] && target <= nums[nums.length - 1]
    ? [pivot, nums.length - 1]
    : [0, pivot - 1];
  while (l <= r) {
    const mid = (l + r) >> 1;
    if (nums[mid] === target) return mid;
    nums[mid] < target ? (l = mid + 1) : (r = mid - 1);
  }
  return -1;
};`
      },
      {
        title: '🔍 Solution 3: Built-in indexOf (Linear)',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1)',
        code: `const searchRotated = (nums, target) => nums.indexOf(target);`
      }
    ],
    defaultInput: { nums: [4, 5, 6, 7, 0, 1, 2], target: 0 },
    testCases: [{ input: { nums: [4, 5, 6, 7, 0, 1, 2], target: 0 }, expected: 4 }],
    stepGenerator: (input) => {
      const nums = input?.nums || [4, 5, 6, 7, 0, 1, 2];
      return [{ stepIndex: 0, description: 'Target 0 found at index 4', array: nums.map((v, i) => ({ value: v, status: i === 4 ? 'match' : 'default', index: i })) }];
    }
  },
  {
    id: 'find-first-and-last-position',
    number: 28,
    title: 'Find First & Last Position',
    category: 'Binary Search',
    difficulty: 'Medium',
    memoryTrick: '💡 Double Binary Search: Perform two Binary Searches. One finding the leftmost bound (`right = mid - 1` on match) and one finding the rightmost bound.',
    description: 'Find starting and ending position of target.',
    examples: [{ input: 'nums = [5, 7, 7, 8, 8, 10], target = 8', output: '[3, 4]' }],
    pseudocode: `function searchRange(nums, target): 2 binary searches for first and last bounds`,
    jsCode: `const searchRange = (nums, target) => {
  const findBound = (isFirst) => {
    let [left, right, bound] = [0, nums.length - 1, -1];
    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      if (nums[mid] === target) {
        bound = mid;
        isFirst ? (right = mid - 1) : (left = mid + 1);
      } else {
        nums[mid] < target ? (left = mid + 1) : (right = mid - 1);
      }
    }
    return bound;
  };
  return [findBound(true), findBound(false)];
};`,
    timeComplexity: 'O(log N)',
    spaceComplexity: 'O(1)',
    alternativeSolutions: [
      {
        title: '✨ Solution 2: Built-in indexOf & lastIndexOf',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1)',
        code: `const searchRange = (nums, target) => [
  nums.indexOf(target),
  nums.lastIndexOf(target)
];`
      },
      {
        title: '🎯 Solution 3: Lower-Bound Helper',
        timeComplexity: 'O(log N)',
        spaceComplexity: 'O(1)',
        code: `const searchRange = (nums, target) => {
  const lowerBound = (x) => {
    let [l, r] = [0, nums.length];
    while (l < r) {
      const mid = (l + r) >> 1;
      nums[mid] < x ? (l = mid + 1) : (r = mid);
    }
    return l;
  };
  const first = lowerBound(target);
  return nums[first] === target ? [first, lowerBound(target + 1) - 1] : [-1, -1];
};`
      }
    ],
    defaultInput: { nums: [5, 7, 7, 8, 8, 10], target: 8 },
    testCases: [{ input: { nums: [5, 7, 7, 8, 8, 10], target: 8 }, expected: [3, 4] }],
    stepGenerator: (input) => {
      const nums = input?.nums || [5, 7, 7, 8, 8, 10];
      return [{ stepIndex: 0, description: 'First & Last Position of 8: [3, 4]', array: nums.map((v, i) => ({ value: v, status: i === 3 || i === 4 ? 'match' : 'default', index: i })) }];
    }
  },
  {
    id: 'missing-number',
    number: 29,
    title: 'Missing Number',
    category: 'Arrays & Hashing',
    difficulty: 'Easy',
    memoryTrick: '💡 Gauss Formula / Math Sum: Expected sum of 0 to N is `N * (N + 1) / 2`. Subtract each array element from expected sum to find the missing number!',
    description: 'Find the missing number in range `[0, n]`.',
    examples: [{ input: 'nums = [3, 0, 1]', output: '2' }],
    pseudocode: `function missingNumber(nums): expectedSum - actualSum`,
    jsCode: `const missingNumber = (nums) => {
  const n = nums.length;
  const expectedSum = (n * (n + 1)) / 2;
  const actualSum = nums.reduce((acc, v) => acc + v, 0);
  return expectedSum - actualSum;
};`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    alternativeSolutions: [
      {
        title: '⚡ Solution 2: Bitwise XOR Cancellation',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1)',
        code: `const missingNumber = (nums) =>
  nums.reduce((xor, num, i) => xor ^ num ^ i, nums.length);`
      },
      {
        title: '📦 Solution 3: Set Lookup',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const missingNumber = (nums) => {
  const set = new Set(nums);
  for (let i = 0; i <= nums.length; i++) {
    if (!set.has(i)) return i;
  }
};`
      }
    ],
    defaultInput: { nums: [3, 0, 1] },
    testCases: [{ input: { nums: [3, 0, 1] }, expected: 2 }],
    stepGenerator: (input) => {
      const nums = input?.nums || [3, 0, 1];
      return [{ stepIndex: 0, description: 'Missing Number = 2', array: nums.map((v, i) => ({ value: v, status: 'default', index: i })) }];
    }
  },
  {
    id: 'find-duplicates-in-array',
    number: 30,
    title: 'Find Duplicates in Array',
    category: 'Arrays & Hashing',
    difficulty: 'Medium',
    memoryTrick: '💡 Negative Index Marking: Since elements are 1 <= nums[i] <= N, use nums[abs(x) - 1] as a visited index by marking it negative!',
    description: 'Find all integers appearing twice in array in O(N) time.',
    examples: [{ input: 'nums = [4, 3, 2, 7, 8, 2, 3, 1]', output: '[2, 3]' }],
    pseudocode: `function findDuplicates(nums): mark index negative`,
    jsCode: `const findDuplicates = (nums) => {
  const res = [];
  for (const num of nums) {
    const val = Math.abs(num);
    const idx = val - 1;
    if (nums[idx] < 0) res.push(val);
    else nums[idx] = -nums[idx];
  }
  return res;
};`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    alternativeSolutions: [
      {
        title: '📦 Solution 2: Set Tracker',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const findDuplicates = (nums) => {
  const seen = new Set();
  return nums.filter((n) => (seen.has(n) ? true : (seen.add(n), false)));
};`
      },
      {
        title: '🗺️ Solution 3: Frequency Map Filter',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const findDuplicates = (nums) => {
  const freq = new Map();
  for (const n of nums) freq.set(n, (freq.get(n) ?? 0) + 1);
  return [...freq].filter(([, c]) => c > 1).map(([n]) => n).sort((a, b) => a - b);
};`
      }
    ],
    defaultInput: { nums: [4, 3, 2, 7, 8, 2, 3, 1] },
    testCases: [{ input: { nums: [4, 3, 2, 7, 8, 2, 3, 1] }, expected: [2, 3] }],
    stepGenerator: (input) => {
      const nums = input?.nums || [4, 3, 2, 7, 8, 2, 3, 1];
      return [{ stepIndex: 0, description: 'Duplicates found: [2, 3]', array: nums.map((v, i) => ({ value: v, status: 'match', index: i })) }];
    }
  },
  {
    id: 'remove-duplicates',
    number: 31,
    title: 'Remove Duplicates from Sorted Array',
    category: 'Two Pointers',
    difficulty: 'Easy',
    memoryTrick: '💡 Unique Writer Pointer: Maintain `k = 0`. Iterate `i` from 1 to N-1. If `nums[i] !== nums[k]`, increment `k++` and copy `nums[k] = nums[i]`.',
    description: 'Remove duplicates in-place from sorted array.',
    examples: [{ input: 'nums = [1, 1, 2, 2, 3, 4, 4, 5]', output: '5' }],
    pseudocode: `function removeDuplicates(nums): k writer pointer`,
    jsCode: `const removeDuplicates = (nums) => {
  if (!nums.length) return 0;
  let k = 0;
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] !== nums[k]) nums[++k] = nums[i];
  }
  return k + 1;
};`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    alternativeSolutions: [
      {
        title: '✨ Solution 2: Set + Splice In-Place',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const removeDuplicates = (nums) => {
  const unique = [...new Set(nums)];
  nums.splice(0, nums.length, ...unique);
  return unique.length;
};`
      },
      {
        title: '👆 Solution 3: For-Of Writer Pointer',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1)',
        code: `const removeDuplicates = (nums) => {
  let k = 0;
  for (const num of nums) {
    if (k === 0 || num !== nums[k - 1]) nums[k++] = num;
  }
  return k;
};`
      }
    ],
    defaultInput: { nums: [1, 1, 2, 2, 3, 4, 4, 5] },
    testCases: [{ input: { nums: [1, 1, 2, 2, 3, 4, 4, 5] }, expected: 5 }],
    stepGenerator: (input) => {
      const nums = input?.nums || [1, 1, 2, 2, 3, 4, 4, 5];
      return [{ stepIndex: 0, description: 'Unique element count = 5', array: nums.map((v, i) => ({ value: v, status: i < 5 ? 'match' : 'default', index: i })) }];
    }
  },
  {
    id: 'rotate-array',
    number: 32,
    title: 'Rotate Array',
    category: 'Arrays & Hashing',
    difficulty: 'Medium',
    memoryTrick: '💡 Three Reversals Trick: `k = k % N`. 1) Reverse entire array `[0..N-1]`. 2) Reverse first k elements `[0..k-1]`. 3) Reverse remaining elements `[k..N-1]`.',
    description: 'Rotate array right by k steps.',
    examples: [{ input: 'nums = [1, 2, 3, 4, 5, 6, 7], k = 3', output: '[5, 6, 7, 1, 2, 3, 4]' }],
    pseudocode: `function rotate(nums, k): 3 reversal phases`,
    jsCode: `const rotate = (nums, k) => {
  if (!nums.length) return nums;
  k %= nums.length;
  const reverse = (arr, start, end) => {
    while (start < end) {
      [arr[start], arr[end]] = [arr[end], arr[start]];
      start++;
      end--;
    }
  };
  reverse(nums, 0, nums.length - 1);
  reverse(nums, 0, k - 1);
  reverse(nums, k, nums.length - 1);
  return nums;
};`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    alternativeSolutions: [
      {
        title: '✂️ Solution 2: Splice + Unshift',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const rotate = (nums, k) => {
  const steps = k % nums.length;
  nums.unshift(...nums.splice(nums.length - steps, steps));
  return nums;
};`
      },
      {
        title: '🗺️ Solution 3: Index Mapping Copy',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const rotate = (nums, k) => {
  const n = nums.length;
  const copy = [...nums];
  copy.forEach((val, i) => {
    nums[(i + k) % n] = val;
  });
  return nums;
};`
      }
    ],
    defaultInput: { nums: [1, 2, 3, 4, 5, 6, 7], k: 3 },
    testCases: [{ input: { nums: [1, 2, 3, 4, 5, 6, 7], k: 3 }, expected: [5, 6, 7, 1, 2, 3, 4] }],
    stepGenerator: (input) => {
      const arr = [5, 6, 7, 1, 2, 3, 4];
      return [{ stepIndex: 0, description: 'Rotated array: [5, 6, 7, 1, 2, 3, 4]', array: arr.map((v, i) => ({ value: v, status: 'match', index: i })) }];
    }
  },

  // ==========================================
  // 2. ARRAY OF OBJECTS (PROBLEMS 33 - 34)
  // ==========================================
  {
    id: 'group-and-aggregate-objects',
    number: 33,
    title: 'Group & Aggregate Array of Objects',
    category: 'Array of Objects',
    difficulty: 'Medium',
    memoryTrick: '💡 Map Reducer Pattern: Use `array.reduce()` with a hash map. For each item, initialize group key if missing, then increment count & accumulate totals.',
    description: 'Given an array of user objects with `name`, `role`, and `score`, group them by `role` and compute total score & user count per role.',
    examples: [
      {
        input: 'users = [{name:"Alice", role:"admin", score:10}, {name:"Bob", role:"user", score:20}, {name:"Charlie", role:"admin", score:30}]',
        output: '{"admin": {count: 2, totalScore: 40}, "user": {count: 1, totalScore: 20}}'
      }
    ],
    pseudocode: `function groupAndAggregate(users):
    return users.reduce((acc, user) => {
        const role = user.role
        if (!acc[role]) acc[role] = { count: 0, totalScore: 0, members: [] }
        acc[role].count++
        acc[role].totalScore += user.score
        acc[role].members.push(user.name)
        return acc
    }, {})`,
    jsCode: `const groupAndAggregate = (users) =>
  users.reduce((acc, { role, score, name }) => {
    acc[role] ??= { count: 0, totalScore: 0, members: [] };
    acc[role].count += 1;
    acc[role].totalScore += score;
    acc[role].members.push(name);
    return acc;
  }, {});`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(K)',
    alternativeSolutions: [
      {
        title: '🗺️ Solution 2: Map + Object.fromEntries',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const groupAndAggregate = (users) => {
  const map = new Map();
  for (const { role, score, name } of users) {
    const entry = map.get(role) ?? { count: 0, totalScore: 0, members: [] };
    entry.count++;
    entry.totalScore += score;
    entry.members.push(name);
    map.set(role, entry);
  }
  return Object.fromEntries(map);
};`
      },
      {
        title: '✨ Solution 3: Object.groupBy + Map Values',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const groupAndAggregate = (users) => {
  const grouped = users.reduce((acc, u) => ((acc[u.role] ??= []).push(u), acc), {});
  return Object.fromEntries(
    Object.entries(grouped).map(([role, list]) => [
      role,
      {
        count: list.length,
        totalScore: list.reduce((sum, u) => sum + u.score, 0),
        members: list.map((u) => u.name)
      }
    ])
  );
};`
      }
    ],
    defaultInput: {
      users: [
        { name: 'Alice', role: 'admin', score: 10 },
        { name: 'Bob', role: 'user', score: 20 },
        { name: 'Charlie', role: 'admin', score: 30 }
      ]
    },
    testCases: [
      {
        input: {
          users: [
            { name: 'Alice', role: 'admin', score: 10 },
            { name: 'Bob', role: 'user', score: 20 },
            { name: 'Charlie', role: 'admin', score: 30 }
          ]
        },
        expected: {
          admin: { count: 2, totalScore: 40, members: ['Alice', 'Charlie'] },
          user: { count: 1, totalScore: 20, members: ['Bob'] }
        }
      }
    ],
    stepGenerator: (input) => {
      const users = input?.users || [
        { name: 'Alice', role: 'admin', score: 10 },
        { name: 'Bob', role: 'user', score: 20 },
        { name: 'Charlie', role: 'admin', score: 30 }
      ];
      const acc = {};
      for (let u of users) {
        if (!acc[u.role]) acc[u.role] = { count: 0, totalScore: 0, members: [] };
        acc[u.role].count++;
        acc[u.role].totalScore += u.score;
        acc[u.role].members.push(u.name);
      }
      return [{
        stepIndex: 0,
        description: 'Grouped & Aggregated: ' + JSON.stringify(acc),
        array: users.map((u, i) => ({ value: `${u.name} (${u.role})`, status: 'match', index: i })),
        hashMap: Object.entries(acc).map(([r, d]) => ({ key: r, value: `Score: ${d.totalScore}, Count: ${d.count}` }))
      }];
    }
  },
  {
    id: 'flatten-nested-tree-array',
    number: 34,
    title: 'Flatten Hierarchy Tree Array',
    category: 'Array of Objects',
    difficulty: 'Medium',
    memoryTrick: '💡 Recursive DFS / Queue BFS: Recursively traverse each node, attach `parentId`, push to flat array, and recurse on `children`.',
    description: 'Flatten a nested tree structure of employee/category objects into a 1D flat array with parent relationships.',
    examples: [
      {
        input: 'tree = [{ id: 1, name: "CEO", children: [{ id: 2, name: "CTO" }] }]',
        output: '[{ id: 1, name: "CEO", parentId: null }, { id: 2, name: "CTO", parentId: 1 }]'
      }
    ],
    pseudocode: `function flattenTree(nodes, parentId = null): recurse children attaching parentId`,
    jsCode: `const flattenTree = (nodes, parentId = null) =>
  nodes.flatMap(({ id, name, children = [] }) => [
    { id, name, parentId },
    ...flattenTree(children, id),
  ]);`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    alternativeSolutions: [
      {
        title: '📚 Solution 2: Iterative Queue (BFS)',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const flattenTree = (nodes) => {
  const queue = nodes.map((node) => ({ ...node, parentId: null }));
  const res = [];
  while (queue.length) {
    const { id, name, parentId, children = [] } = queue.shift();
    res.push({ id, name, parentId });
    queue.push(...children.map((c) => ({ ...c, parentId: id })));
  }
  return res;
};`
      },
      {
        title: '🧩 Solution 3: Reduce Recursive Accumulator',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const flattenTree = (nodes, parentId = null) =>
  nodes.reduce(
    (acc, { id, name, children = [] }) => [
      ...acc,
      { id, name, parentId },
      ...flattenTree(children, id)
    ],
    []
  );`
      }
    ],
    defaultInput: {
      tree: [
        {
          id: 1,
          name: 'CEO',
          children: [
            { id: 2, name: 'CTO', children: [{ id: 4, name: 'Dev' }] },
            { id: 3, name: 'CFO' }
          ]
        }
      ]
    },
    testCases: [{ input: { tree: [{ id: 1, name: 'CEO', children: [{ id: 2, name: 'CTO' }] }] }, expectedLength: 2 }],
    stepGenerator: () => [{ stepIndex: 0, description: 'Flat Hierarchy Array created.', array: [{ value: 'CEO (P:null)', status: 'match' }, { value: 'CTO (P:1)', status: 'match' }] }]
  },

  // ==========================================
  // 3. OBJECT MANIPULATION (PROBLEMS 35 - 37)
  // ==========================================
  {
    id: 'string-path-to-nested-object',
    number: 35,
    title: 'Convert String Path to Nested Object',
    category: 'Object Manipulation',
    difficulty: 'Easy',
    memoryTrick: '💡 Right-to-Left Reducer / Pointer Traverse: Split path by "." into keys. Either reduceRight: keys.reduceRight((val, k) => ({ [k]: val }), value) or loop left-to-right setting nested objects!',
    description: 'Write a function which converts a dot-separated string path and a value ("a.b.c", "someValue") into a deeply nested object { a: { b: { c: "someValue" } } }.',
    examples: [
      { input: 'path = "a.b.c", value = "someValue"', output: '{ "a": { "b": { "c": "someValue" } } }' },
      { input: 'path = "user.profile.age", value = 25', output: '{ "user": { "profile": { "age": 25 } } }' }
    ],
    pseudocode: `function stringPathToObject(path, value):
    keys = path.split('.')
    return keys.reduceRight((acc, key) => ({ [key]: acc }), value)`,
    jsCode: `const stringPathToObject = (path, value) =>
  path.split('.').reduceRight((acc, key) => ({ [key]: acc }), value);`,
    timeComplexity: 'O(K) where K is number of path keys',
    spaceComplexity: 'O(K)',
    alternativeSolutions: [
      {
        title: '🔁 Solution 2: Iterative Reference Pointer',
        timeComplexity: 'O(K)',
        spaceComplexity: 'O(K)',
        code: `const stringPathToObject = (path, value) => {
  const keys = path.split('.');
  const root = {};
  let curr = root;
  keys.forEach((key, idx) => {
    curr = curr[key] = idx === keys.length - 1 ? value : {};
  });
  return root;
};`
      },
      {
        title: '🌀 Solution 3: Recursive Builder',
        timeComplexity: 'O(K)',
        spaceComplexity: 'O(K)',
        code: `const stringPathToObject = (path, value) => {
  const [head, ...rest] = path.split('.');
  return rest.length
    ? { [head]: stringPathToObject(rest.join('.'), value) }
    : { [head]: value };
};`
      }
    ],
    defaultInput: { path: 'a.b.c', value: 'someValue' },
    testCases: [
      { input: { path: 'a.b.c', value: 'someValue' }, expected: { a: { b: { c: 'someValue' } } } },
      { input: { path: 'user.profile.age', value: 25 }, expected: { user: { profile: { age: 25 } } } }
    ],
    stepGenerator: (input) => {
      const p = input?.path || 'a.b.c';
      const val = input?.value !== undefined ? input.value : 'someValue';
      const keys = p.split('.');
      const steps = [];

      steps.push({
        stepIndex: 0,
        description: `Initialize path conversion: path = "${p}", leaf value = "${val}". Keys = [${keys.map(k => `"${k}"`).join(', ')}].`,
        array: keys.map((k, i) => ({ value: k, status: 'default', index: i })),
        variables: { path: p, value: val }
      });

      let currentObj = val;
      for (let i = keys.length - 1; i >= 0; i--) {
        const key = keys[i];
        currentObj = { [key]: currentObj };

        steps.push({
          stepIndex: steps.length,
          description: `Wrapping key '${key}' ➔ Current nested object: ${JSON.stringify(currentObj)}`,
          array: keys.map((k, idx) => ({
            value: k,
            status: idx === i ? 'active' : (idx > i ? 'match' : 'default'),
            index: idx
          })),
          pointers: { keyPos: i },
          hashMap: [{ key: `Level ${keys.length - i}`, value: JSON.stringify(currentObj) }],
          variables: { key, currentStructure: JSON.stringify(currentObj) }
        });
      }

      steps.push({
        stepIndex: steps.length,
        description: `🎉 Final nested object created: ${JSON.stringify(currentObj)}`,
        array: keys.map((k, idx) => ({ value: k, status: 'match', index: idx })),
        hashMap: Object.entries(currentObj).map(([k, v]) => ({ key: k, value: JSON.stringify(v), status: 'match' })),
        variables: { result: JSON.stringify(currentObj) }
      });

      return steps;
    }
  },
  {
    id: 'flatten-nested-object',
    number: 36,
    title: 'Flatten Nested Object',
    category: 'Object Manipulation',
    difficulty: 'Medium',
    memoryTrick: '💡 Recursive Key Join: Recursively iterate keys. If value is an object, recurse passing `currentKey.childKey`; else set `res[prefix] = val`.',
    description: 'Convert deeply nested object into flat object with dot-notation key paths.',
    examples: [{ input: 'obj = { a: { b: { c: 1 } }, d: 2 }', output: '{ "a.b.c": 1, "d": 2 }' }],
    pseudocode: `function flattenObject(obj, prefix=''): dfs recurse joining keys with dot`,
    jsCode: `const flattenObject = (obj, prefix = '') =>
  Object.entries(obj).reduce((acc, [key, val]) => {
    const newKey = prefix ? \`\${prefix}.\${key}\` : key;
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      Object.assign(acc, flattenObject(val, newKey));
    } else {
      acc[newKey] = val;
    }
    return acc;
  }, {});`,
    timeComplexity: 'O(K)',
    spaceComplexity: 'O(K)',
    alternativeSolutions: [
      {
        title: '📚 Solution 2: Iterative Stack',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const flattenObject = (obj) => {
  const res = {};
  const stack = Object.entries(obj).reverse();
  while (stack.length) {
    const [key, val] = stack.pop();
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      stack.push(...Object.entries(val).map(([k, v]) => [\`\${key}.\${k}\`, v]).reverse());
    } else {
      res[key] = val;
    }
  }
  return res;
};`
      },
      {
        title: '🌀 Solution 3: FlatMap + Object.fromEntries',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const flattenObject = (obj, prefix = '') =>
  Object.fromEntries(
    Object.entries(obj).flatMap(([k, v]) => {
      const key = prefix ? \`\${prefix}.\${k}\` : k;
      return v && typeof v === 'object' && !Array.isArray(v)
        ? Object.entries(flattenObject(v, key))
        : [[key, v]];
    })
  );`
      }
    ],
    defaultInput: { obj: { a: { b: { c: 1 } }, d: 2 } },
    testCases: [{ input: { obj: { a: { b: { c: 1 } }, d: 2 } }, expected: { 'a.b.c': 1, 'd': 2 } }],
    stepGenerator: () => [{ stepIndex: 0, description: 'Flattened Object: {"a.b.c": 1, "d": 2}', hashMap: [{ key: 'a.b.c', value: '1' }, { key: 'd', value: '2' }] }]
  },
  {
    id: 'get-object-property-path',
    number: 37,
    title: 'Get Property by String Path (Lodash .get)',
    category: 'Object Manipulation',
    difficulty: 'Medium',
    memoryTrick: '💡 String Regex Split: Normalize array bracket notation a[0].b into dot notation a.0.b, split by ., then iterate using reduce().',
    description: 'Retrieve deeply nested property value using string path (e.g. "a[0].b.c").',
    examples: [{ input: 'obj = { a: [{ b: { c: 42 } }] }, path = "a[0].b.c"', output: '42' }],
    pseudocode: `function get(obj, path, defaultValue): parse keys and traverse`,
    jsCode: `const getProperty = (obj, path, defaultValue = undefined) =>
  path
    .replace(/\\[(\\d+)\\]/g, '.$1')
    .split('.')
    .filter(Boolean)
    .reduce((acc, key) => acc?.[key], obj) ?? defaultValue;`,
    timeComplexity: 'O(K)',
    spaceComplexity: 'O(K)',
    alternativeSolutions: [
      {
        title: '🔁 Solution 2: For-Of Traversal with Null Check',
        timeComplexity: 'O(K)',
        spaceComplexity: 'O(K)',
        code: `const getProperty = (obj, path, defaultValue = undefined) => {
  const keys = path.replace(/\\[(\\d+)\\]/g, '.$1').split('.').filter(Boolean);
  let curr = obj;
  for (const key of keys) {
    if (curr == null) return defaultValue;
    curr = curr[key];
  }
  return curr ?? defaultValue;
};`
      },
      {
        title: '🌀 Solution 3: Recursive Path Resolver',
        timeComplexity: 'O(K)',
        spaceComplexity: 'O(K)',
        code: `const getProperty = (obj, path, defaultValue = undefined) => {
  const keys = Array.isArray(path)
    ? path
    : path.replace(/\\[(\\d+)\\]/g, '.$1').split('.').filter(Boolean);
  if (!keys.length) return obj ?? defaultValue;
  return obj == null ? defaultValue : getProperty(obj[keys[0]], keys.slice(1), defaultValue);
};`
      }
    ],
    defaultInput: { obj: { a: [{ b: { c: 42 } }] }, path: 'a[0].b.c' },
    testCases: [{ input: { obj: { a: [{ b: { c: 42 } }] }, path: 'a[0].b.c' }, expected: 42 }],
    stepGenerator: () => [{ stepIndex: 0, description: 'Resolved path "a[0].b.c" -> 42', variables: { result: 42 } }]
  },

  // ==========================================
  // 4. JS POLYFILLS (PROBLEMS 38 - 40)
  // ==========================================
  {
    id: 'polyfill-map',
    number: 38,
    title: 'Polyfill: Array.prototype.myMap',
    category: 'Polyfills',
    difficulty: 'Easy',
    memoryTrick: '💡 Callback Loop: Create output array `res = []`. Loop `for (let i=0; i<this.length; i++)`, invoke `callback(this[i], i, this)`, push result to `res`.',
    description: 'Custom polyfill for Array.prototype.map.',
    examples: [{ input: 'arr = [1, 2, 3]', output: '[2, 4, 6]' }],
    pseudocode: `Array.prototype.myMap = function(callback, thisArg): loop and transform`,
    jsCode: `Array.prototype.myMap = function(callback, thisArg) {
  const res = new Array(this.length);
  for (let i = 0; i < this.length; i++) {
    if (i in this) res[i] = callback.call(thisArg, this[i], i, this);
  }
  return res;
};`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    alternativeSolutions: [
      {
        title: '🧩 Solution 2: Using Reduce Internally',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `Array.prototype.myMap = function (callback, thisArg) {
  return this.reduce((acc, val, i, arr) => {
    acc[i] = callback.call(thisArg, val, i, arr);
    return acc;
  }, Array(this.length));
};`
      },
      {
        title: '🔁 Solution 3: For-Each Index Push',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `Array.prototype.myMap = function (callback, thisArg) {
  const res = [];
  for (let i = 0; i < this.length; i++) {
    if (Object.hasOwn(this, i)) res.push(callback.call(thisArg, this[i], i, this));
  }
  return res;
};`
      }
    ],
    defaultInput: { arr: [1, 2, 3, 4] },
    testCases: [{ input: { arr: [1, 2, 3, 4] }, expected: [2, 4, 6, 8] }],
    stepGenerator: (input) => {
      const arr = input?.arr || [1, 2, 3, 4];
      return [{ stepIndex: 0, description: 'Transformed array: [2, 4, 6, 8]', array: arr.map(v => ({ value: v * 2, status: 'match' })) }];
    }
  },
  {
    id: 'polyfill-filter',
    number: 39,
    title: 'Polyfill: Array.prototype.myFilter',
    category: 'Polyfills',
    difficulty: 'Easy',
    memoryTrick: '💡 Predicate Check: Create output array `res = []`. Loop items; if `Boolean(callback(item, i, array)) === true`, push item to `res`.',
    description: 'Custom polyfill for Array.prototype.filter.',
    examples: [{ input: 'arr = [1, 2, 3, 4]', output: '[2, 4]' }],
    pseudocode: `Array.prototype.myFilter = function(callback): loop and test predicate`,
    jsCode: `Array.prototype.myFilter = function(callback, thisArg) {
  const res = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this && callback.call(thisArg, this[i], i, this)) {
      res.push(this[i]);
    }
  }
  return res;
};`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    alternativeSolutions: [
      {
        title: '🧩 Solution 2: Using Reduce Internally',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `Array.prototype.myFilter = function (callback, thisArg) {
  return this.reduce((acc, val, i, arr) => {
    if (callback.call(thisArg, val, i, arr)) acc.push(val);
    return acc;
  }, []);
};`
      },
      {
        title: '🛡️ Solution 3: Strict Type Check + Object.hasOwn',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `Array.prototype.myFilter = function (callback, thisArg) {
  if (typeof callback !== 'function') throw new TypeError('Callback must be a function');
  const res = [];
  for (let i = 0; i < this.length; i++) {
    if (Object.hasOwn(this, i) && callback.call(thisArg, this[i], i, this)) {
      res.push(this[i]);
    }
  }
  return res;
};`
      }
    ],
    defaultInput: { arr: [1, 2, 3, 4, 5, 6] },
    testCases: [{ input: { arr: [1, 2, 3, 4, 5, 6] }, expected: [2, 4, 6] }],
    stepGenerator: () => [{ stepIndex: 0, description: 'Filtered evens: [2, 4, 6]', array: [{ value: 2, status: 'match' }, { value: 4, status: 'match' }, { value: 6, status: 'match' }] }]
  },
  {
    id: 'polyfill-reduce',
    number: 40,
    title: 'Polyfill: Array.prototype.myReduce',
    category: 'Polyfills',
    difficulty: 'Medium',
    memoryTrick: '💡 Accumulator Initializer: If `initialValue` provided, start `acc = initialValue` and `startIdx = 0`. Else `acc = arr[0]` and `startIdx = 1`. Update `acc = callback(acc, val, i, arr)`.',
    description: 'Custom polyfill for Array.prototype.reduce.',
    examples: [{ input: 'arr = [1, 2, 3, 4], initialValue = 0', output: '10' }],
    pseudocode: `Array.prototype.myReduce = function(callback, initialValue): accumulator loop`,
    jsCode: `Array.prototype.myReduce = function(callback, initialValue) {
  let hasInitial = arguments.length >= 2;
  let acc = hasInitial ? initialValue : this[0];
  let startIdx = hasInitial ? 0 : 1;
  for (let i = startIdx; i < this.length; i++) {
    if (i in this) acc = callback(acc, this[i], i, this);
  }
  return acc;
};`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    alternativeSolutions: [
      {
        title: '🛡️ Solution 2: Empty-Array Guard + Nullish Check',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1)',
        code: `Array.prototype.myReduce = function (callback, initialValue) {
  const hasInitial = arguments.length >= 2;
  if (!this.length && !hasInitial) throw new TypeError('Reduce of empty array');
  let acc = hasInitial ? initialValue : this[0];
  for (let i = hasInitial ? 0 : 1; i < this.length; i++) {
    if (Object.hasOwn(this, i)) acc = callback(acc, this[i], i, this);
  }
  return acc;
};`
      },
      {
        title: '🌀 Solution 3: Recursive Reduce',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `Array.prototype.myReduce = function (callback, initialValue) {
  const step = (idx, acc) =>
    idx >= this.length ? acc : step(idx + 1, callback(acc, this[idx], idx, this));
  return arguments.length >= 2 ? step(0, initialValue) : step(1, this[0]);
};`
      }
    ],
    defaultInput: { arr: [1, 2, 3, 4], initialValue: 0 },
    testCases: [{ input: { arr: [1, 2, 3, 4], initialValue: 0 }, expected: 10 }],
    stepGenerator: () => [{ stepIndex: 0, description: 'Accumulated sum = 10', variables: { acc: 10 } }]
  },

  // ==========================================
  // 5. TRICKY OUTPUT-BASED (PROBLEMS 41 - 42)
  // ==========================================
  {
    id: 'tricky-event-loop',
    number: 41,
    title: 'Tricky: Event Loop & Microtasks',
    category: 'Tricky Output',
    difficulty: 'Medium',
    memoryTrick: '💡 Synchronous -> Microtasks (Promises/queueMicrotask) -> Macrotasks (setTimeout/setInterval). Microtask queue empties completely before next Macrotask!',
    description: 'Execution order between Sync code, setTimeout (Macrotask), and Promise (Microtask).',
    examples: [{ input: 'Sync -> Macrotask -> Microtask', output: '["1: Sync Start", "2: Sync End", "3: Microtask", "4: Macrotask"]' }],
    pseudocode: `Call Stack -> Microtasks (Promise) -> Macrotasks (setTimeout)`,
    jsCode: `const eventLoopDemo = () => {
  const logs = [];
  logs.push('1: Sync Start');
  setTimeout(() => logs.push('4: Macrotask (setTimeout)'), 0);
  Promise.resolve().then(() => logs.push('3: Microtask (Promise)'));
  logs.push('2: Sync End');
  return logs;
};`,
    timeComplexity: 'O(1)',
    spaceComplexity: 'O(1)',
    alternativeSolutions: [
      {
        title: '⚡ Solution 2: Async/Await Microtask Behavior',
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1)',
        code: `const eventLoopDemo = async () => {
  const logs = ['1: Sync Start'];
  setTimeout(() => logs.push('4: Macrotask (setTimeout)'), 0);
  await Promise.resolve();
  logs.push('3: Microtask (after await)');
  return logs;
};`
      },
      {
        title: '🔄 Solution 3: queueMicrotask API',
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1)',
        code: `const eventLoopDemo = () => {
  const logs = ['1: Sync Start'];
  setTimeout(() => logs.push('4: Macrotask (setTimeout)'), 0);
  queueMicrotask(() => logs.push('3: Microtask (queueMicrotask)'));
  logs.push('2: Sync End');
  return logs;
};`
      }
    ],
    defaultInput: { run: true },
    testCases: [{ input: { run: true }, expected: ['1: Sync Start', '2: Sync End', '3: Microtask (Promise)', '4: Macrotask (setTimeout)'] }],
    stepGenerator: () => [
      { stepIndex: 0, description: 'Sync Start', variables: { console: '1: Sync Start' } },
      { stepIndex: 1, description: 'Sync End', variables: { console: '2: Sync End' } },
      { stepIndex: 2, description: 'Microtask (Promise.then)', variables: { console: '3: Microtask (Promise)' } },
      { stepIndex: 3, description: 'Macrotask (setTimeout)', variables: { console: '4: Macrotask (setTimeout)' } }
    ]
  },
  {
    id: 'tricky-var-closure-loop',
    number: 42,
    title: 'Tricky: Closures & `var` in Loops',
    category: 'Tricky Output',
    difficulty: 'Easy',
    memoryTrick: '💡 Scope binding: `var` creates a SINGLE function-scoped variable shared across all `setTimeout` closures (printing 3, 3, 3). Fix with `let` (block scope) or IIFE!',
    description: 'Why var loop with setTimeout prints 3, 3, 3 instead of 0, 1, 2.',
    examples: [{ input: 'var loop inside setTimeout', output: '[3, 3, 3]' }],
    pseudocode: `var i shared globally; loop finishes i=3 before callbacks execute`,
    jsCode: `const closureLoopVar = () => {
  const result = [];
  for (var i = 0; i < 3; i++) {
    result.push(i);
  }
  return result;
};`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    alternativeSolutions: [
      {
        title: '✅ Solution 2: Block-Scoped `let` Fix',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const closureLoopLet = () => {
  const result = [];
  for (let i = 0; i < 3; i++) {
    setTimeout(() => result.push(i), 0);
  }
  return result;
};`
      },
      {
        title: '🔒 Solution 3: IIFE Closure Capture (Pre-ES6 Fix)',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const closureLoopIIFE = () => {
  const result = [];
  for (var i = 0; i < 3; i++) {
    ((captured) => setTimeout(() => result.push(captured), 0))(i);
  }
  return result;
};`
      }
    ],
    defaultInput: { run: true },
    testCases: [{ input: { run: true }, expected: [3, 3, 3] }],
    stepGenerator: () => [{ stepIndex: 0, description: 'Shared var i reached 3. Timeouts print: [3, 3, 3]', variables: { output: '[3, 3, 3]' } }]
  },
  {
    id: 'reverse-vowels-of-a-string',
    number: 43,
    title: 'Reverse Only Vowels of a String',
    category: 'Two Pointers',
    difficulty: 'Easy',
    memoryTrick: '💡 Two Pointers with Vowel Set: Use Set("aeiouAEIOU"). Left pointer advances until vowel, Right pointer retreats until vowel. Swap them and move both inward (left++, right--)!',
    description: 'Given a string `s`, reverse only all the vowels in the string and return it. The vowels are "a", "e", "i", "o", and "u", and they can appear in both lower and upper cases, more than once.',
    examples: [
      { input: 's = "hello"', output: '"holle"' },
      { input: 's = "leetcode"', output: '"leotcede"' },
      { input: 's = "IceCreAm"', output: '"AceCreIm"' }
    ],
    pseudocode: `function reverseVowels(s):
    vowels = new Set("aeiouAEIOU")
    arr = s.split('')
    left = 0, right = arr.length - 1

    while left < right:
        while left < right and not vowels.has(arr[left]):
            left++
        while left < right and not vowels.has(arr[right]):
            right--
        swap(arr[left], arr[right])
        left++, right--

    return arr.join('')`,
    jsCode: `const reverseVowels = (s) => {
  const vowels = new Set('aeiouAEIOU');
  const arr = [...s];
  let [left, right] = [0, arr.length - 1];

  while (left < right) {
    while (left < right && !vowels.has(arr[left])) left++;
    while (left < right && !vowels.has(arr[right])) right--;
    if (left < right) {
      [arr[left], arr[right]] = [arr[right], arr[left]];
      left++;
      right--;
    }
  }
  return arr.join('');
};`,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    alternativeSolutions: [
      {
        title: '🧩 Solution 2: Extract Vowels + Replace',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const reverseVowels = (s) => {
  const vowels = s.match(/[aeiou]/gi) ?? [];
  return s.replace(/[aeiou]/gi, () => vowels.pop());
};`
      },
      {
        title: '📚 Solution 3: Stack Pass + Rebuild',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N)',
        code: `const reverseVowels = (s) => {
  const isVowel = (ch) => 'aeiouAEIOU'.includes(ch);
  const stack = [...s].filter(isVowel);
  return [...s].map((ch) => (isVowel(ch) ? stack.pop() : ch)).join('');
};`
      }
    ],
    defaultInput: { s: 'hello' },
    testCases: [
      { input: { s: 'hello' }, expected: 'holle' },
      { input: { s: 'leetcode' }, expected: 'leotcede' },
      { input: { s: 'IceCreAm' }, expected: 'AceCreIm' },
      { input: { s: 'race car' }, expected: 'race car' }
    ],
    stepGenerator: (input) => {
      const originalStr = input?.s || 'hello';
      const vowels = new Set(['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U']);
      const arr = originalStr.split('');
      const steps = [];
      let left = 0;
      let right = arr.length - 1;

      steps.push({
        stepIndex: 0,
        description: `Initialize string array: [${arr.join(', ')}]. Target vowels: "aeiouAEIOU". Left pointer at 0, Right pointer at ${right}.`,
        array: arr.map((c, i) => ({
          value: c,
          status: vowels.has(c) ? 'active' : 'default',
          index: i
        })),
        pointers: { left: 0, right },
        variables: { left: 0, right, string: arr.join('') }
      });

      while (left < right) {
        // Move left until vowel
        while (left < right && !vowels.has(arr[left])) {
          left++;
        }
        // Move right until vowel
        while (left < right && !vowels.has(arr[right])) {
          right--;
        }

        if (left < right) {
          const leftChar = arr[left];
          const rightChar = arr[right];

          steps.push({
            stepIndex: steps.length,
            description: `Found vowels at left index ${left} ('${leftChar}') and right index ${right} ('${rightChar}'). Ready to swap!`,
            array: arr.map((c, i) => ({
              value: c,
              status: i === left || i === right ? 'active' : (vowels.has(c) ? 'visited' : 'default'),
              index: i
            })),
            pointers: { left, right },
            variables: { left, right, leftVowel: leftChar, rightVowel: rightChar }
          });

          // Swap
          arr[left] = rightChar;
          arr[right] = leftChar;

          steps.push({
            stepIndex: steps.length,
            description: `Swapped vowels! arr[${left}]='${rightChar}', arr[${right}]='${leftChar}'. Current string: "${arr.join('')}". Move inward (left++, right--).`,
            array: arr.map((c, i) => ({
              value: c,
              status: i === left || i === right ? 'match' : (vowels.has(c) ? 'visited' : 'default'),
              index: i
            })),
            pointers: { left, right },
            variables: { left, right, current: arr.join('') }
          });

          left++;
          right--;
        }
      }

      steps.push({
        stepIndex: steps.length,
        description: `🎉 Completed! All vowels reversed. Result: "${arr.join('')}"`,
        array: arr.map((c, i) => ({
          value: c,
          status: vowels.has(c) ? 'match' : 'default',
          index: i
        })),
        pointers: {},
        variables: { result: arr.join('') }
      });

      return steps;
    }
  }
];
