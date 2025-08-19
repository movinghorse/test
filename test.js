// 将多维数组转换为一维数组。
function flatten(arr) {
    return arr.reduce((pre, cur) => pre.concat(Array.isArray(cur) ? flatten(cur) : cur), []);
}

// 将多维数组转换为一维数组，使用栈来实现。
function flattenUseStack(arr) {
    const stack = [...arr];
    
    const res = [];
    while (stack.length) {
        const next = stack.pop();
        console.log(next);
        if (Array.isArray(next)) {
            stack.push(...next);
        } else {
            res.push(next);
        }
    }
    return res.reverse();
}

// 示例
const arr = [1, 2, [3, 4, [5, 6]]];
const flattened = flattenUseStack(arr);
console.log(flattened); // [1, 2, 3, 4, 5, 6]


// 实现防抖函数 debounce，确保函数在延迟时间内只执行一次。
function debounce(func, delay) {
    let timer;
    return function(...args) {
        clearTimeout(timer);
        timer = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    }
}

// 示例
const log = debounce(console.log, 1000);
log('Hello'); // 不会立即执行
log('World'); // 1 秒后执行，输出 'World'


// 实现节流函数 throttle，限制函数在一定时间内最多执行一次。
function throttle(func, delay) {
    let timer;
    return function(...args) {
        if (!timer) {
            timer = setTimeout(() => {
                func.apply(this, args);
                timer = null;
            }, delay);
        }
    }
}

// 示例
const log = throttle(console.log, 1000);
log('Hello'); // 立即执行
log('World'); // 1 秒后执行，输出 'World'


// 实现函数柯里化，将多个参数的函数转换为接受一个参数的函数序列。
function curry(func) {
    return function curried(...args) {
        if (args.length >= func.length) {
            return func.apply(this, args);
        } else {
            return function(...args2) {
                return curried.apply(this, args.concat(args2));
            }
        }
    }
}

// 示例
function add(a, b, c) {
    return a + b + c;
}
