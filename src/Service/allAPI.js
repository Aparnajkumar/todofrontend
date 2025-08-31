import { CommonAPI } from "./common"
import { serverURL } from "./serviceAPI"

export const addtodoAPI = async(reqBody)=>
    {
    return await CommonAPI("post",`${serverURL}/todos`,reqBody)
}


export const getalltodoAPI=async()=>
    {
    return await CommonAPI("get",`${serverURL}/todos`,"")}



export const deletetodoAPI=async(id)=>
{
return await CommonAPI("delete",`${serverURL}/todos/${id}`,"")
}

export const getedidtodoAPI = async (id) => {
  return await CommonAPI("get", `${serverURL}/todos/${id}`,"");
}

export const updatetodoAPI=async(id,reqBody)=>{
    return await CommonAPI("put",`${serverURL}/todos/${id}`,reqBody)
}