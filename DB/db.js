const mongoose = require('mongoose')
require('dotenv').config()

mongoose.connection.on('disconnected', () => {
  console.error('MongoDB disconnected! Trying to reconnect...');
  connectDB();
});

mongoose.connection.on('connected', () => {
  console.log('MongoDB reconnected!');
});

const connectDB = async ()=>{
    try {
        mongoose.connect(process.env.DATABASE)
        .then(()=>{ console.log("DB Connected Successfully");
})
    } catch (error) {
        console.error('MongoDB connection error:', err.message);
          process.exit(1); 
    }
}


module.exports = connectDB