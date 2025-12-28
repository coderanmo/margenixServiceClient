import { useEffect, useState } from "react"
import axios from "axios"
import { motion } from "framer-motion"
import { MapPin, Send, Wrench } from "lucide-react"
import { useSelector } from "react-redux"
import { toast, ToastContainer } from "react-toastify"
import { useNavigate } from "react-router"

export default function CreateRequest() {

    const token = useSelector((store) => store.user.tokenClient)
    const apiBaseUrlWeb = import.meta.env.VITE_APIBASEURLWEB
    let navigate = useNavigate()
    const [services, setServices] = useState([])
    const [serviceType, setServiceType] = useState("")
    const [location, setLocation] = useState("")

    useEffect(() => {
        axios.get(`${apiBaseUrlWeb}home/home-services`)
            .then((res) => setServices(res.data.data))
            .catch((err) => console.log(err))
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!serviceType || !location) {
            alert("Please select service and location")
            return
        }
        axios.post(`${apiBaseUrlWeb}order/create`, {
            serviceType,
            location
        },
            { headers: { Authorization: `Bearer ${token}` } }
        )
            .then((resApi) => resApi.data)
            .then((resFinal) => {
                if (resFinal.status == 1) {
                    toast.success(resFinal.msg)
                    setTimeout(() => {
                        navigate('/cart')
                    }, 2500)
                }
                else {
                    toast.error(resFinal.msg)
                }
            })
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 flex items-center justify-center px-4">
            <ToastContainer />
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white w-full max-w-lg p-8 rounded-2xl shadow-xl"
            >

                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                    <Wrench className="w-6 h-6 text-blue-600" />
                    Request a Service
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* SERVICE SELECT */}
                    <div>
                        <label className="block text-sm font-medium mb-1 text-gray-600">
                            Select Service
                        </label>

                        <select
                            value={serviceType}
                            onChange={(e) => setServiceType(e.target.value)}
                            className="
                w-full border border-gray-300 
                p-3 rounded-xl 
                focus:outline-none 
                focus:ring-2 
                focus:ring-blue-500
              "
                        >
                            <option >-- Choose a Service --</option>

                            {services.map((item) => (
                                <option key={item._id} value={item.servicesName}>
                                    {item.servicesName}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* LOCATION INPUT */}
                    <div>
                        <label className="block text-sm font-medium mb-1 text-gray-600">
                            Your Location
                        </label>

                        <div className="flex items-center border border-gray-300 rounded-xl px-3">
                            <MapPin className="text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Enter your area or city"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                className="
                  w-full p-3 rounded-xl 
                  focus:outline-none
                "
                            />
                        </div>
                    </div>

                    {/* SUBMIT BUTTON */}
                    {
                        token ?
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.95 }}
                                type="submit"
                                className="cursor-pointer
                                        w-full bg-blue-600 text-white 
                                        py-3 rounded-xl 
                                        font-semibold 
                                        flex items-center justify-center gap-2
                                        hover:bg-blue-700 transition
                                        "
                            >
                                <Send className="w-5 h-5 " />
                                Send Request
                            </motion.button>
                            :  
                            <motion.button
                              onClick={()=>toast.error('please login')}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.95 }}
                                
                                className="
                                cursor-pointer
                                        w-full bg-blue-600 text-white 
                                        py-3 rounded-xl 
                                        font-semibold 
                                        flex items-center justify-center gap-2
                                        hover:bg-blue-700 transition
                                        "
                            >
                                <Send className="w-5 h-5 cursor-pointer" />
                                Send (Request)
                            </motion.button>
                            

                    }

                </form>
            </motion.div>
        </div>
    )
}
