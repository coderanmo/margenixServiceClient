import React, { useEffect, useState } from 'react'
import { Trash2, Edit } from 'lucide-react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';

export default function Cart() {

    const [checked, setChecked] = useState(false);
    let apiBaseUrlHelper = import.meta.env.VITE_APIBASEURLHELPER
    let apiBaseUrlWeb = import.meta.env.VITE_APIBASEURLWEB
    let token = useSelector((store) => store.user.tokenClient)
    console.log(token)
    let [servceData, setServiceData] = useState([])

    let getOrder = () => {
        axios.post(`${apiBaseUrlWeb}order/view-client`, {}, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then((resApi) => resApi.data)
            .then((resFinal) => {
                setServiceData(resFinal.data)
            })
    }
    useEffect(() => {
        getOrder()
    }, [token])

   let statusChange=(accid,helperId)=>{
      axios.post(`${apiBaseUrlWeb}order/complete-work`,{accid,helperId},{
        headers: {
                Authorization: `Bearer ${token}`
            }
      })
      .then((resApi)=>resApi.data)
      .then((resFinal)=>{
        if(resFinal.status==1)
        {
            toast.success(resFinal.msg)
            getOrder()
        }
        else{
            toast.error(resFinal.msg)
        }
      })
   }

   let deleteRequest=(accid)=>{
    axios.post(`${apiBaseUrlWeb}order/cancel-request-user`,{accid},{
        headers: {
                Authorization: `Bearer ${token}`
            }
      })
      .then((resApi)=>resApi.data)
      .then((resFinal)=>{
        if(resFinal.status==1)
        {
            toast.success(resFinal.msg)
            getOrder()
        }
        else{
            toast.error(resFinal.msg)
        }
      })
   }

    return (
        <div className="min-h-screen bg-gray-50 p-4">
            <ToastContainer />
            <div className="max-w-6xl mx-auto">
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <div className="p-6 bg-gradient-to-r from-blue-600 to-blue-700">
                        <h2 className="lg:text-2xl sm:text-[16px] text-[14px] font-bold text-white">Data Table</h2>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Select</th>
                                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Index</th>
                                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Category</th>
                                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Status</th>
                                    
                                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">helperName</th>
                                    
                                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">helperPhone</th>
                                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    servceData.map((item, index) => (
                                        <tr key={item._id} className="hover:bg-gray-50 border-b border-gray-200">

                                            <td className="px-4 py-4">
                                                <input
                                                    type="checkbox"
                                                    className="w-5 h-5 rounded border-gray-300"
                                                />
                                            </td>

                                            <td className="px-4 py-4 text-sm font-medium text-gray-900">
                                                {index + 1}
                                            </td>
                                            <td className="px-4 py-4 text-sm text-gray-900">
                                                {item.serviceType}
                                                
                                            </td>

                                            <td className="px-4 py-4 text-sm text-gray-900 font-semibold">
                                                {item.status}
                                            </td>
                                            
                                            <td className="px-4 py-4 text-sm text-gray-900 font-semibold">
                                               {item.status =='accepted' || item.status =='completed'  ? item.helperId.helperName :'NULL'}
                                            </td>
                                            
                                            <td className="px-4 py-4 text-sm text-gray-900 font-semibold">
                                                {item.status =='accepted' || item.status =='completed' ? item.helperId.helperPhone :'NULL'}
                                            </td>


                                            <td className="px-4 py-4">
                                                <div className="flex gap-2">
                                                    {
                                                        item.status == 'accepted' &&
                                                        <button onClick={()=>statusChange(item._id,item.helperId)} className="cursor-pointer px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 flex items-center gap-1 text-sm">
                                                            <Edit size={16} />{item.status}
                                                        </button>
                                                    }
                                                    {
                                                        item.status == 'pending' &&
                                                        <>
                                                            <button onClick={() => toast.error('status change by helper only')} className="cursor-pointer px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 flex items-center gap-1 text-sm">
                                                                <Edit size={16} />{item.status}
                                                            </button>
                                                            <button onClick={()=>deleteRequest(item._id)} className="cursor-pointer px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600 flex items-center gap-1 text-sm">
                                                                <Trash2 size={16} /> Delete
                                                            </button>
                                                        </>
                                                    }
                                                    {
                                                        item.status == 'completed' &&
                                                        <button  onClick={()=>toast.error('already work complete')} className="cursor-not-drop  px-3 py-2 bg-green-500 text-white rounded hover:bg-blue-600 flex items-center gap-1 text-sm">
                                                            <Edit size={16} />{item.status}
                                                        </button>
                                                    }
                                                </div>
                                            </td>

                                        </tr>
                                    ))}

                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}
