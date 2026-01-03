console.log("Server is starting...");

// File name and directory name
console.log("File Name: ", __filename);
console.log("Directory Name: ", __dirname);
console.log("Module Wrapper: ", module);


// // Module Wrapper
(function (exports, require, module, __filename, __dirname) {
  console.log("Inside Module Wrapper");
})();

// Node.js wraps every file in a function like that.

// That wrapper:
// gives each file its own private scope
// provides require, exports, module, __filename, __dirname
// is why modules don’t clash with each other


(function (exports, require, module,__filename, __dirname){
    // nodejs wraps every file in this wrapper module
})()