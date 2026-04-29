const inpuy = document.getElementById("text")
const btn = document.getElementById("add")
const list = document.getElementById("list")

let tasks = []

function render () {
    list.innerHTML=""

    for(let i=0; i<tanks.legth;i++){
        const task =tanks[i]
        const li =document.createElement('li')
        li.textContent=task
        list.appendChild(li)
    }
}

class  task {
    constructor(id,text,name){
this.id=id
this.text
this.name        
    }
    render(){
      const li = document.createElement('li')
      li.textContent='${this.id} ${this.text} ${this.name}'

      list.appendChild(li)
    }
}
