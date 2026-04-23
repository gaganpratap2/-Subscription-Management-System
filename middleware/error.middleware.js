// const errorMiddleware = (err, req, res, next) => {
//     console.error(err);

//     let statusCode = err.statusCode || 500;
//     let message = err.message || 'Server Error';

//     if (err.name === 'CastError') {
//         message = 'Resource not found';
//         statusCode = 400;
//     }

//     if (err.code === 11000) {
//         message = 'Duplicate field value entered';
//         statusCode = 400;
//     }

//     if (err.name === 'ValidationError') {
//         message = Object.values(err.errors).map(val => val.message).join(', ');
//         statusCode = 400;
//     }

//     res.status(statusCode).json({
//         success: false,
//         error: message,
//     });
// };











const errorMiddleware = (err , req , res , next) => {
    try{
        let error = { ...err };
        error.message = err.message;
        console.error(err);

        // mongoose bad objectId
        if(err.name === 'CastError'){
            const message = 'Resource not found';
            error = new Error(message);
            error.statusCode = 400;
        }

        if(err.code === 11000){
            const message = 'Duplicate field value entered';
            error = new Error(message);
            error.statusCode = 400;
        }

        if(err.name === 'ValidationError'){
            const message = Object.values(err.errors).map(val => val.message);
            error = new Error(message.join(', '));
            error.statusCode = 400;
        }


        res.status(error.statusCode || 500).json({success:false , error:error.message || 'Server Error'});

    }catch(error){
        next(error);
    }
}


export default errorMiddleware;