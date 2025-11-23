
function open_user(id){
    let user = get_user_by_id(id)
    if(!user)return
    viewed_user=user
    display('user')
    document.getElementById('u-name').innerHTML=user.name
    document.getElementById('u-pfp').src=user.pfp
}

function get_user_by_id(id){
    for(let i=0;i<user_list.length;i++){
        if(user_list[i].id==id){
            return user_list[i]
        }
    }
    return false
}
function get_user_by_socket(socket){
    for(let i=0;i<user_list.length;i++){
        if(user_list[i].socket==socket){
            return user_list[i]
        }
    }
    return false
}

function get_user(username){
    for(let i=0;i<user_list.length;i++){
        if(user_list[i].name==username){
            return user_list[i]
        }
    }
    return false
}

function update_users(){
    document.getElementById('user-list').innerHTML=''
    user_list.forEach(user=>{
        document.getElementById('user-list').innerHTML+=`
            <div class="row gap" style="align-items: center;">
            <img src=${user.pfp} alt="" style="width: 75px;height: 75px;border-radius: 100px;">
            <div onclick="open_user('${user.id}')">${user.name}</div>
        </div>`
    })
}

 function set_user(newUser){
    /**if(!get_user(user.name)){
        socket.emit('set user',user);
    }else{
        let idx = user_list.findIndex(u => u.name === user.name);
        user_list[idx] = user;
    }**/
    document.getElementById('user-pfp').src=newUser.pfp
    document.getElementById('user-name').textContent=`name: ${newUser.name}`
}

function update_user(){
    let new_name = document.getElementById('user-name-input').value?document.getElementById('user-name-input').value:user.name
    let newpfp = document.getElementById('pfp-name-input').value?document.getElementById('pfp-name-input').value:user.pfp
    let newUser = user
    newUser.name = new_name
    newUser.pfp = newpfp
    user=newUser
    set_user(user)
    socket.emit('update user',(newUser))
}
