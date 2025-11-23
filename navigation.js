 function open_tab(doc,btn,classname,btnclass){
    let docs = document.querySelectorAll(classname);
    docs.forEach(el => {
        el.style.display = (el.id === doc) ? 'flex' : 'none';
        if(el.id==doc){
           current_room=doc
        }
    });
    if(!btn)return
    let btns = document.querySelectorAll(btnclass)
    btns.forEach(el=>{
        el.style.backgroundColor = (el === btn) ? 'red' : 'rgb(34, 40, 192)';
    })
}

function display(doc,btn){
    let docs = document.querySelectorAll('.tab');
    let btns = document.querySelectorAll('.switch')
    docs.forEach(el => {
        el.style.display = (el.id === doc) ? 'flex' : 'none';
    });
    if(!btn)return
    btns.forEach(el=>{
        el.style.backgroundColor = (el === btn) ? 'red' : 'rgb(34, 40, 192)';
    })
}

function open_chat_room(room,btn){
    let docs = document.querySelectorAll('.chat-room');
    docs.forEach(el => {
        el.style.display = (el.id === room) ? 'flex' : 'none';
        current_room=room
    });
    if(!btn)return
    let btns = document.querySelectorAll('.switch-r')
    btns.forEach(el=>{
        el.style.backgroundColor = (el === btn) ? 'red' : 'rgb(34, 40, 192)';
    })
}