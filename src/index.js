import { mergeSort } from './mergeSort.js';

class Node {
  constructor(data, leftChild = null, rightChild = null) {
    if (data === undefined || data === null) throw new Error('No data given');
    this.data = data;
    this.leftChild = leftChild;
    this.rightChild = rightChild;
  }
}

class Tree {
  constructor(arr) {
    if (
      !Array.isArray(arr) ||
      arr.length < 1 ||
      !arr.every((e) => typeof e === 'number')
    ) {
      throw new Error('Input must be a non-empty array of numbers');
    }

    this.root = this.buildTree(arr);
  }

  buildTree(arr) {
    //sorting arr
    const sortedArr = mergeSort(arr);

    //remove duplicates
    const uniqueArr = [];

    for (let i = 0; i < sortedArr.length; i++) {
      if (sortedArr[i] !== sortedArr[i + 1]) {
        uniqueArr.push(sortedArr[i]);
      }
    }

    if (uniqueArr.length < 1) {
      return null;
    }

    const mid = Math.floor((uniqueArr.length - 1) / 2);
    const root = new Node(uniqueArr[mid]);
    root.leftChild = this.buildTree(uniqueArr.slice(0, mid));
    root.rightChild = this.buildTree(uniqueArr.slice(mid + 1));

    return root;
  }

  // Write insert(value) and deleteItem(value) functions that insert/delete the given value.
  // You’ll have to deal with several cases for delete, such as when a node has children or not.
  insert(value) {
    let current = this.root;

    if (value === undefined || value === null) {
      throw new Error('Please enter a value to insert');
    }

    while (current) {
      if (current.data === value)
        throw new Error('Duplicate value not allowed');
      if (value > current.data) {
        if (current.rightChild) current = current.rightChild;
        else current.rightChild = new Node(value);
        return;
      } else {
        if (current.leftChild) current = current.leftChild;
        else current.leftChild = new Node(value);
        return;
      }
    }
  }

  deleteItem(value) {
    if (value === undefined || value === null) {
      throw new Error('Please enter a value to delete');
    }

    let prev = null;
    let current = this.root;

    if (!current) {
      throw new Error('Tree is empty, nothing to delete');
    }

    while (current) {
      if (current.data === value) {
        if (current.leftChild === null && current.rightChild === null) {
          if (!prev) return (this.root = null);
          if (prev.leftChild === current) prev.leftChild = null;
          else prev.rightChild = null;
          return;
        }

        if (current.leftChild === null || current.rightChild === null) {
          if (!prev) {
            if (current.leftChild === null) this.root = current.rightChild;
            else this.root = current.leftChild;
            return;
          }

          if (prev.leftChild === current) {
            prev.leftChild = current.leftChild || current.rightChild;
          } else {
            prev.rightChild = current.leftChild || current.rightChild;
          }
          return;
        }

        if (current.leftChild && current.rightChild) {
          let next = current.rightChild;
          let parentOfNext = current;

          while (next.leftChild) {
            parentOfNext = next;
            next = next.leftChild;
          }

          current.data = next.data;

          if (parentOfNext === current) {
            // successor was immediate right child
            parentOfNext.rightChild = next.rightChild;
          } else {
            // successor was deeper left child
            parentOfNext.leftChild = next.rightChild;
          }

          return;
        }
      }

      prev = current;

      if (value > current.data) current = current.rightChild;
      else current = current.leftChild;
    }

    throw new Error('Value doesnt exist in the tree');
  }

  find(value) {
    if (value === null) throw new Error('Please enter a value to find');

    let current = this.root;
    if (!current) throw new Error('Tree is empty');

    while (current) {
      if (value === current.data) {
        return current;
      }

      if (value > current.data) current = current.rightChild;
      else current = current.leftChild;
    }

    return null;
  }

  levelOrderForEachRec(callback, queue = [this.root]) {
    if (queue.length === 0) {
      return;
    }

    const current = queue.shift();
    callback(current);

    if (current.leftChild) queue.push(current.leftChild);
    if (current.rightChild) queue.push(current.rightChild);

    this.levelOrderForEachRec(callback, queue);
  }

  levelOrderForEachIte(callback) {
    if (typeof callback !== 'function')
      throw new Error('Callback is required and must be a function');

    const queue = [];
    if (this.root) queue.push(this.root);

    while (queue.length > 0) {
      const current = queue.shift();
      callback(current);

      if (current.leftChild) queue.push(current.leftChild);
      if (current.rightChild) queue.push(current.rightChild);
    }
  }

  // Write inOrderForEach(callback), preOrderForEach(callback), and postOrderForEach(callback) functions that
  // also accept a callback as a parameter. Each of these functions should traverse the tree in their respective
  // depth-first order and pass each node to the provided callback.

  preOrderForEachRec(callback, node = this.root) {
    if (typeof callback !== 'function')
      throw new Error('Callback is required and must be a function');

    if (!node) return;

    callback(node);

    this.preOrderForEachRec(callback, node.leftChild);
    this.preOrderForEachRec(callback, node.rightChild);
  }

  preOrderForEachIte(callback) {
    if (typeof callback !== 'function') {
      throw new Error('Callback is required and must be a function');
    }

    if (!this.root) return;

    const stack = [this.root];

    while (stack.length > 0) {
      const current = stack.pop();
      callback(current);

      // Push right first so left is processed next
      if (current.rightChild) stack.push(current.rightChild);
      if (current.leftChild) stack.push(current.leftChild);
    }
  }

  inOrderForEachRec(callback, node = this.root) {
    if (typeof callback !== 'function')
      throw new Error('Callback is required and must be a function');

    if (!node) return;

    this.inOrderForEachRec(callback, node.leftChild);
    callback(node);
    this.inOrderForEachRec(callback, node.rightChild);
  }

  inOrderForEachIte(callback) {
    const stack = [];
    let current = this.root;

    while (current || stack.length > 0) {
      while (current) {
        stack.push(current); // Remember the node to visit after left subtree
        current = current.leftChild; // Go as left as possible
      }

      current = stack.pop(); // Backtrack to the node
      callback(current); // Visit the node

      current = current.rightChild; // Now process right subtree
    }
  }

  postOrderForEachRec(callback, node = this.root) {
    if (typeof callback !== 'function')
      throw new Error('Callback is required and must be a function');

    if (!node) return;

    this.postOrderForEachRec(callback, node.leftChild);
    this.postOrderForEachRec(callback, node.rightChild);
    callback(node);
  }

  postOrderForEachIte(callback) {
    if (typeof callback !== 'function') {
      throw new Error('Callback is required and must be a function');
    }

    if (!this.root) return;

    const stack1 = [this.root];
    const stack2 = [];

    while (stack1.length > 0) {
      const current = stack1.pop();
      stack2.push(current);

      if (current.leftChild) stack1.push(current.leftChild);
      if (current.rightChild) stack1.push(current.rightChild);
    }

    while (stack2.length > 0) {
      const node = stack2.pop();
      callback(node);
    }
  }

  heightIte(value) {
    const node = this.find(value);
    if (!node) return null;

    let highestLevel = 0;

    const queue = [];
    queue.push({ node: node, level: 0 });

    while (queue.length > 0) {
      const { node: currentNode, level: currentLevel } = queue.shift();

      if (currentLevel > highestLevel) highestLevel = currentLevel;

      if (currentNode.leftChild) {
        queue.push({ node: currentNode.leftChild, level: currentLevel + 1 });
      }

      if (currentNode.rightChild) {
        queue.push({ node: currentNode.rightChild, level: currentLevel + 1 });
      }
    }

    return highestLevel;
  }

  heightRec(value) {
    const node = this.find(value);
    if (!node) return null;

    function getHeight(currentNode) {
      if (!currentNode) return -1;

      const leftHeight = getHeight(currentNode.leftChild);
      const rightHeight = getHeight(currentNode.rightChild);

      return Math.max(leftHeight, rightHeight) + 1;
    }

    return getHeight(node);
  }

  //Write a depth(value) function that returns the depth of the node containing the given value.
  //Depth is defined as the number of edges in the path from that node to the root node.
  //If the value is not found in the tree, the function should return null.

  depthIte(value) {
    let current = this.root;
    if (!current) return null;

    let depth = 0;

    while (current) {
      if (value === current.data) {
        return depth;
      }

      depth++;
      if (value > current.data) current = current.rightChild;
      else current = current.leftChild;
    }

    return null;
  }

  depthRec(value) {
    function findDepth(node, currentDepth) {
      if (!node) return null;

      if (node.data === value) return currentDepth;

      const leftDepth = findDepth(node.leftChild, currentDepth + 1);
      if (leftDepth !== null) return leftDepth;

      return findDepth(node.rightChild, currentDepth + 1);
    }

    if (!this.root) return null;

    return findDepth(this.root, 0);
  }

  isBalanced(node = this.root) {
    function check(node) {
      // Base case: empty subtree
      if (!node) return { height: -1, balanced: true };

      // Recursively get info from left and right subtrees
      const left = check(node.leftChild);
      const right = check(node.rightChild);

      // Current node is balanced if:
      // 1. Both subtrees are balanced, and
      // 2. Their heights differ by no more than 1
      const balanced =
        left.balanced &&
        right.balanced &&
        Math.abs(left.height - right.height) <= 1;

      // Height of current node
      const height = 1 + Math.max(left.height, right.height);

      return { height, balanced };
    }

    // Start from the root
    return check(node).balanced;
  }

  //Write a rebalance function that rebalances an unbalanced tree.
  //Tip: You’ll want to use a traversal method to provide a new array to the buildTree function.

  rebalance() {
    const newArr = [];

    // Use your existing inorder traversal
    this.inOrderForEachRec((node) => {
      newArr.push(node.data);
    });

    // Rebuild balanced tree
    this.root = this.buildTree(newArr);
  }
}

const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null) {
    return;
  }
  if (node.rightChild !== null) {
    prettyPrint(node.rightChild, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  }
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  if (node.leftChild !== null) {
    prettyPrint(node.leftChild, `${prefix}${isLeft ? '    ' : '│   '}`, true);
  }
};

const tree = new Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
prettyPrint(tree.root);
