function open_chat(username){
    document.getElementById('private-messages').style.display='flex'
    document.getElementById('private-messages').innerHTML=''
    let chat_data={chat:username,messages:[]}
    if(find_user(username)){
        chat_data=find_user(username)
    }else{
        user_chats.push(chat_data)
    }
    current_chat=chat_data
    display('private-chat')
    open_tab('private-chat-room',null,'.ct','')
    current_chat.messages.forEach(msg=>{
        document.getElementById('private-messages').innerHTML+=`<p>${msg}</p>`
    })
    update_user_chats()
}

function open_chat_room(room){
    for(let i = 0; i < chat_rooms.length;i++){
        if(chat_rooms[i].name==room){
            document.getElementById('the-chat-room').innerHTML=''
            document.getElementById('the-chat-room').innerHTML=`<h2>${chat_rooms[i].name}<h2>`
            current_chat_room = chat_rooms[i].name
            for(let j=0;j<chat_rooms[i].messages.length;j++){
                document.getElementById('the-chat-room').innerHTML+=`<p>${chat_rooms[i].messages[j]}</p>`
            }
        }
    }
}

function open_private_chat_room(id){
    open_tab('private-chat-room',null,'.ct','')
    let current_chat
    for(let i=0;i<private_chats.length;i++){
        if(private_chats[i].id==id){
            current_chat=private_chats[i]
            current_private_chat_index=i
        }
    }
    document.getElementById('private-messages').innerHTML=''
     document.getElementById('private-messages').innerHTML+=`<h3>${current_chat.key}</h3>`
    current_chat.messages.forEach(msg=>{
        document.getElementById('private-messages').innerHTML+=`<p>${msg}</p>`
    })
    
}

function send_public_message(){
    let msg = `${user.name}:${document.getElementById('public-message-input').value}`
    document.getElementById('public-message-input').value=''
    socket.emit('public chat message',{text:msg,room:current_chat_room})
}

function send_private_message(){
    let selected_chat = private_chats[current_private_chat_index]
    let receiver
    for(let i=0;i<selected_chat.users.length;i++){
        if(selected_chat.users[i]!=user.socket){
            receiver=selected_chat.users[i]
        }
    }
    let msg = `${user.name}:${document.getElementById('p-input-message').value}`
    socket.emit('private chat message',{key:selected_chat.key,sender:user.socket,receiver:receiver,text:msg})
    document.getElementById('p-input-message').value=''
}

function create_new_chat(socket){
    let newChat={
        id:private_chats.length,
        key:`${user.socket}-${socket}`,
        users:[user.socket,socket],
        messages:[]
    }
    private_chats.push(newChat)
    display('private-chat')
    update_private_chats()
    open_private_chat_room(newChat.id)
}


function update_private_chats(){
    document.getElementById('chat-list').innerHTML=''
    private_chats.forEach(chat=>{
        let u
        for(let i=0;i<chat.users.length;i++){
            if(chat.users[i]!=user.socket){
                u = get_user_by_socket(chat.users[i])
            }
        }
        document.getElementById('chat-list').innerHTML+=`
            <div class="row gap" style="align-items: center;">
                <img src=${u.pfp} alt="" style="width: 75px;height: 75px; border-radius: 100px;">
                <div>${u.name}</div>
                <button onclick="open_private_chat_room(${chat.id})">chat</button>
            </div>`
    })
}

