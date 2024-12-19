is.num = n => typeof n === "number"
is.nan = n => Number.isNaN(n)
is.str = n => typeof n === "string"
is.bool = n => typeof n === "boolean"
is.undef = n => typeof n === "undefined"
is.def = n => typeof n !== "undefined"
is.arr = n => typeof n === "object" && n !== null && n.length !== undefined
is.obj = n => typeof n === "object"
is.fun = n => typeof n == "function"
is.truthy = n => n && true ? true : false
is.falsy = n => n && true ? false : true
