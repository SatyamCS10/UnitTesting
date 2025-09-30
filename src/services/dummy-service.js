import { helper } from './helper-service.js';

export const execute = () => {

    const result = helper();
    if(result){
        return "Learning Backend Development";
    }
    else{
        return "Learning Unit Testing";
    }
}