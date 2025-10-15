
import { toast } from 'react-toastify';
import CookingCard from './CookingCard';
import CookingComplete from './CookingComplete';
import OrderCard from './OrderCard';
import States from './States'
import React, { use, useState } from 'react';



const OrderContainer = ({orderPromise}) => {
    const data = use(orderPromise)
    const [orders, setOrders] = useState(data)

    const[cookingItems, setCookingItems] = useState([]) 
    
    const handleOrders =(order) => {
    
    const isExit = cookingItems.find((item) => item.id == order.id)
    if (isExit){
        toast.error("Already cooking")
        return;
    }
    toast.info ("Order called")
    const newCookingItems = [...cookingItems,order]
    setCookingItems(newCookingItems)
    }

    const[readyItems, setReadyItems] = useState([])
    const handleReadyItems = (order)=> {
        order.cookingTime = new Date().toLocaleTimeString()
        toast.success("Cooking Completed")
        const newReadyItems = [...readyItems,order]
        setReadyItems(newReadyItems);
        const remaining = cookingItems.filter((item) => item.id !== order.id)
        setCookingItems(remaining)
        const OrderRemaining = orders.filter((item) => item.id !== order.id)
        setOrders(OrderRemaining)
    }
   
    return (
        <div>
            <States 
            order={orders.length}
            cooking ={cookingItems.length}
            complete= {readyItems.length}
            >

            </States>
            <section className='w-11/12 mx-auto py-10 grid grid-cols-1 lg:grid-cols-12 gap-5'>
                <div className='lg:col-span-7 '>
                    <h2 className='font-bold text-4xl'> Current Orders</h2>
                    <div className='space-y-5'>
                        {
                            orders.map((item) => 
                           <OrderCard handleOrders={handleOrders} key={item.id} order={item}></OrderCard>
                        )
                        }
                    </div>
                </div>
                <div className='lg:col-span-5 space-y-5'>
                 <h2 className='font-bold text-4xl'> Cooking </h2>
                 <div className='shadow p-10'>
                    {
                        cookingItems.map((order => <CookingCard handleReadyItems={handleReadyItems} key={order.id} order={order}></CookingCard> ))
                    }
                 </div>
                 <h2 className='font-bold text-4xl'> Ready to Serve</h2>
                 <div className='shadow p-10'>
                    {
                        readyItems.map((order => <CookingComplete key={order.id} order={order}></CookingComplete>))
                    }
                 </div>

                </div>
            </section>
        </div>
    );
};

export default OrderContainer;