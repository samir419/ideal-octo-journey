const express = require('express');
const path = require('path');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 8000;

app.use('/', express.static(path.join(__dirname)));

app.get('/', async (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/battle',async (req,res)=>{
    res.sendFile(path.join(__dirname, 'battle copy.html'));
})
app.get('/test',async (req,res)=>{
    res.sendFile(path.join(__dirname, 'test.html'));
})

let users = []
let chats = []
io.on('connection', (socket) => {
    let newUser = {id:users.length,name:`guest${users.length}`,socket:socket.id,pfp:'assets/N.png'}
    users.push(newUser)
    io.to(socket.id).emit('register',(newUser))
    io.emit('get users',users)
    console.log('new user'+JSON.stringify(newUser))
    socket.on('update user', (targetUser) => {
        for(let i=0;i<users.length;i++){
            if(users[i].id==targetUser.id){
                users[i]=targetUser
                io.emit('get users',users)
            }
        }
    });
    socket.on('public chat message', (data) => {
        io.emit('public chat message',(data))
    });
    
    socket.on('get users',()=>{
        io.to(socket.id).emit('get users',users)
    });
    socket.on('private chat message', (data) => {
        io.to(data.sender).emit('private chat message',(data))
        io.to(data.receiver).emit('private chat message',(data))
    });
    socket.on('get users all',()=>{
        io.emit('users',users)
    })
    socket.on('create private chat',(data)=>{
        console.log(`create private chat with:${users}`)
        chats.push({id:data.id, users:data.users, messages:[]})
        socket.join(data.id);
        //io.emit('private chat created', {id:data.id,users:data.users});
        const userChats = chats.filter(chat => chat.users.includes(socket.username));
        io.to(socket.id).emit('user chats', userChats);
        io.to(data.id).emit('private chat created', {id:data.id,users:data.users});
    })
    socket.on('private message old',(data)=>{
        console.log(`private message:${data}`)
        let chat = chats.find(c=>c.id==data.id)
        if(chat){
            chat.messages.push({username:socket.username,message:data.message})
            //io.emit('private message', {id:data.id,username:socket.username,message:data.message});
            io.to(data.id).emit('private message', {id:data.id,username:socket.username,message:data.message});
        }
    });
     socket.on('playmove',(data)=>{
        io.emit('play_data',data)
    })

  // Handle disconnection
  socket.on('disconnect', () => {
     for(let i=0;i<users.length;i++){
        if(users[i].socket==socket.id){
            console.log(`${users[i].name} left`)
            users[i].name='deleted user'
            //users[i].pfp='assets/N.png'
            //users.splice(i,1)
        }
     }
  });
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});