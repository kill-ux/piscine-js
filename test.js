const test = () => {
  let timeout
  timeout = setInterval(function (){
    console.log("aaaaaa")
    console.log("aaaaaa")
    console.log("aaaaaa")
    console.log(this)
    this["_repeat"] = null
    timeout = undefined
    console.log(this)
    console.log("bbbbbb")
  },0)
}

test()