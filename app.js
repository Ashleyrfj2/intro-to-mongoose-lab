const dotenv=require('dotenv');
dotenv.config();
const mongoose = require('mongoose');
const prompt = require('prompt-sync')();   
const User = require('./models/user');

const connect = async () => {
await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB')


}
//What would you like to do?

//   1. Create a customer      
//   2. View all customers      
//   3. Update a customer           
//   4. Delete a customer
//   5. quit

 async function menu() {
    while (true){               //forever runs until something stops it (exit)
    console.log('Welcome to the terminal thing that does stuff');
     console.log('Please select an action to perform:');
     console.log('1. Create a userr');
     console.log('2. View all user');
     console.log('3. Update a user');
     console.log('4. Delete a user');
     console.log('5. Quit');
     const selection= prompt('Type the corresponding number to the action    ');
    
        switch (selection) {
    case '1':
        // Create a user
        const userData = {
            name: prompt('Enter name: '),
            age: parseInt(prompt('Enter age: '))
        };
        const user = await User.create(userData);
        console.log(`Created user: ${user}`);
        break;
        
    case '2':
        // View all users
        const allUsers = await User.find({});
        console.log('All customers:');
        console.log(allUsers);
        break;
        
    case '3':
        // Update a users
        const updateId = prompt("Enter the ID of the customer to update: ");
        const updatedUser = await User.findByIdAndUpdate(
            updateId,
            {
                name: prompt('Enter updated name: '),
                age: parseInt(prompt('Enter updated age: '))
            },
            { new: true }
        );
        console.log(`Updated user: ${updatedUser}`);
        break;
        
    case '4':
        // Delete a users
        const deleteId = prompt("Enter the ID of the customer to delete: ");
        const deletedUser = await User.findByIdAndDelete(deleteId);
        
        if (deletedUser) {
            console.log(`Deleted user: ${deletedUser}`);
        } else {
            console.log('User not found');
        }
       break;
        
    case '5':{
        // Quit
        await mongoose.disconnect();
        console.log('Disconnecting from this thing');
        console.log('Goodbye!');
       return;
         }
        
    default:
        console.log('Invalid selection. Please choose 1-5.');
        break;
}

 

    }}
 
connect();
 menu();
   
        


    





















 