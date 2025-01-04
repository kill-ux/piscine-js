const test = () => {
  let timeout
  timeout = setInterval(function (){
    console.log("aaaaaaaaa")
    clearInterval(timeout)
    console.log("bbbbbbbbbbb")
  },0)
}

test()