import mongoose from "mongoose";

const subscriptionSchema  = new mongoose.Schema({
    name : {
        type : String,
        require : [true , 'Subscription name is required'],
        trim : true,
        minLength: 6,
        maxLength : 50
    },

    price : {
        type : Number,
        require : [true , 'Subscription price is required'],
        min : [0 , 'price must be greater than 0']
    },

    currency : {
        type : String,
        enum : ['USD' , 'EUR' , 'INR' , 'RUBEL'],
        default : 'INR'
    },

    frequency : {
        type : String,
        enum : ['daily' , 'weekly' ,'monthly', 'yearly'],
    },

    category : {
        type : String,
        enum : ['sports' , 'news' ,'entertainment' , 'lifestyle' , 'technology'],
        require : true

    },

    paymentMethod : {
        type : String,
        require : true,
        trim : true
    },
    
    status : {
        type : String,
        enum : ['Active' , 'Inactive' , 'Expired'],
        default : 'Active'
    },

    startDate : {
        type : Date,
        require : true,
        validate : {
            validator : (value) => value <= new Date(),
            message : 'Start date must be in past', 
        }
    },

     renewalDate : {
        type : Date,
        require : true,
        validate : {
            validator : function(value) { 
                return value > this.startDate
            } ,
            message : 'Renewal Date must be after start date',
        }
    } ,

    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User',
        require : true,
        index : true
    }
  
} , {timestamps : true});


subscriptionSchema.pre('save' , function(next) {
    if(!this.renewalDate){
        const renewalPeriod = {
            daily : 1,
            weekly : 7,
            monthly : 30,
            yearly : 365,
        }

        this.renewalDate = new Date(this.startDate);
        this.renewalDate.setDate(this.renewalDate.getDate() + renewalPeriod[this.frequency]);
    }

    if(this.renewalDate < new Date()){
        this.status = 'expired'
    }

    next();

})


const subscription = mongoose.model('subscription' , subscriptionSchema);

export default subscription;