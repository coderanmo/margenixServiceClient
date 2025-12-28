import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
    Wrench,
    Truck,
    ShoppingBag,
    Package,
    Home,
    Phone,
} from "lucide-react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { toast, ToastContainer } from "react-toastify";
import { fetchCartData } from "../../redux/slice/cartSlice";

// ICON MAP (icon names coming from API)
const iconMap = {
    Wrench: <Wrench size={45} />,
    Truck: <Truck size={45} />,
    ShoppingBag: <ShoppingBag size={45} />,
    Package: <Package size={45} />,
    Home: <Home size={45} />,
    Phone: <Phone size={45} />,
};

export default function Services() {
    const [services, setServices] = useState([]);
    let apiBaseUrlWeb = import.meta.env.VITE_APIBASEURLWEB
    let getServices = () => {
        axios.get(`${apiBaseUrlWeb}home/home-services`)
            .then((resApi) => resApi.data)
            .then((resFinal) => {
                setServices(resFinal.data)
            })
    }
    useEffect(() => {
        getServices()
    }, [])

    return (
        <section className="w-full min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-16 px-4">
            <ToastContainer />
            <div className="max-w-7xl mx-auto text-center mb-12">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-800 drop-shadow-sm"
                >
                    Our Premium Services
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="mt-4 text-gray-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto px-3"
                >
                    High-quality, reliable, and fast services designed to make your daily life easier.
                </motion.p>
            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

                <>
                    {services.map((items, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4 }}
                            className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl border border-gray-100 transition-all hover:-translate-y-1 cursor-pointer"
                        >
                            <AddServices items={items} />
                        </motion.div>
                    ))}
                </>
            </div>
        </section>
    );
}


let AddServices = ({ items }) => {

    let apiBaseUrlWeb = import.meta.env.VITE_APIBASEURLWEB
    let token = useSelector((store) => store.user.tokenClient)
    let dispatch = useDispatch()

    let cartData = useSelector((store) => store.myCart.cart)
    let matchCart = cartData.find((obj) => obj.productNameId == items._id)
    console.log(cartData)
    let addToCart = () => {
        if (token) {
            let obj = {
                prudctId: items._id,
                productName: items.servicesName,
                price: items.servicesPrice,
            }
            axios.post(`${apiBaseUrlWeb}cart/add-tocart`, obj, {
                headers: {
                    Authorization: `bearer ${token}`
                }
            })
                .then((resApi) => resApi.data)
                .then((resFinal) => {
                    if (resFinal.status == 1) {
                        toast.success(resFinal.msg)
                        dispatch(fetchCartData())

                    }
                })
        }
        else {
            toast.error('please login')
        }
    }

    let deleteCart = () => {
        axios.post(`${apiBaseUrlWeb}cart/remove-Cart`, { cid: matchCart._id }, {
            headers: {
                Authorization: `bearer ${token}`
            }
        })
            .then((resApi) => resApi.data)
            .then((resFinal) => {
                if (resFinal.status == 1) {
                    toast.success(resFinal.msg)
                    dispatch(fetchCartData())
                }
            })
    }

    useEffect(() => {
        dispatch(fetchCartData())
    }, [])
    return (
        <>
            <div className="flex justify-center text-blue-600 mb-4 drop-shadow-md">
                {iconMap[items.icon] || <Home size={45} />}
            </div>

            <h3 className="text-xl font-semibold text-gray-800 text-center mb-2">
                {items.servicesName}
            </h3>

            <p className="text-gray-600 text-center text-sm mb-4">
                {items.servicesDescription}
            </p>

            <p className="text-blue-700 text-lg font-bold text-center">
                ₹ {items.servicesPrice}
            </p>
            {/*
                matchCart ?
                    <button onClick={deleteCart} className="cursor-pointer mt-5 w-full bg-red-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-all text-sm md:text-base shadow-md">
                        remove to Cart
                    </button>
                    :
                    <button onClick={addToCart} className="cursor-pointer mt-5 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-all text-sm md:text-base shadow-md">
                        Add to Cart
                    </button>
            */}
        </>
    )
}