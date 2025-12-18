import React, { useState } from 'react'
import './OrderForm.css';
import shippment from '../../../assets/shippment.jpg';
import { useNavigate } from "react-router-dom";



const OrderForm = () => {
  const navigate = useNavigate();

  const gotoCart =()=>
  {
    navigate("/");
  }
  
    const [fullname, setFullName] = useState('');
    const [phoneno, setPhoneNo] = useState('');
    const [email, setEmail] = useState('');
    const [houseno, setHouseNo] = useState('');
    const [city, setCity] = useState('');
    const [postalcode, setPostalCode] = useState('');
    const [country, setCountry] = useState('');
    const [deliveryopt, setDeliveryOpt] = useState('standard');
    const [nextpage, setNextPage] = useState(1);
  

    const formData = {
       fullname: fullname,
        phone_no: phoneno,
        email: email,
        houseno : houseno,
        city: city,
        postalcode: postalcode,
        country:country,
        delivery_opt: deliveryopt
    }
    const handlepage = (e) =>
    {
        e.preventDefault();
        setNextPage(nextpage +1) 

         if (!fullname || !phoneno || !email || !houseno || !city || !postalcode || !country || !deliveryopt) {
            alert('Please fill in all fields');
             return;
         }
         if (email.indexOf('@') === -1) 
            {
             alert('Please enter a valid email');
            return;
         }
        
    
         console.log(formData);
     }


    return (
        <form onSubmit={handlepage}>
        <div className='shippment_Form'>
           
            <div className="details">
                
                 <div className="left">
                    <img src={shippment} alt="Shipping Form" />
                </div>
               <div className="right">
                   
               <h1>Shipment Information</h1>
                    <div className="group">
                        
                        <label htmlFor="fullname">Fullname</label>
                        <input type="text" id="fullname"
                            value={fullname}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Enter your fullname"
                            name="fullname" />
                    </div>
                    
                    <div className="group">
                        <label htmlFor="phoneno">Phone Number</label>
                        <input type="number" id="phoneno"
                            value={phoneno}
                            onChange={(e) => setPhoneNo(e.target.value)}
                            placeholder="Enter your Contact no"
                            name="phoneno" />
                    </div>
                    <div className="group">
                        <label htmlFor="houseno">House #</label>
                        <input type="text" id="houseno"
                            value={houseno}
                            onChange={(e) => setHouseNo(e.target.value)}
                            placeholder="Enter your House no"
                            name="houseno" />
                            </div>
                            <div className="group">
                              <label htmlFor="city">City</label>
                        <input type="text" id="city"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            placeholder="Enter your City"
                            name="city" />
                            </div>
                            <div className="group">
                           <label htmlFor="postalcode">Postal Code</label>
                        <input type= "number" id='postalcode'
                            value={postalcode}
                            onChange={(e) => setPostalCode(e.target.value)}
                            placeholder="Postal Code"
                            name="postalcode" /> 
                            </div>
                             <div className="group">
                            <label htmlFor="country">Country</label>
                        <input type="text" id="country"
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                            placeholder="Country"
                            name="country" /> 
                            </div>
                    
                    <div className="group">
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            name="email" />
                    </div>
                    <div className="group">
                        <label htmlFor="deliveryopt">Delivery Option</label>
                       
                   <select id='deliveryopt' 
                   value={deliveryopt} 
                   onChange={
                    (e) => {setDeliveryOpt(e.target.value)
                      console.log("Delivery option:",e.target.value)
                      }} >
                   
                   <option value="standard">Standard (3 to 5 working days)</option>
                   <option value="express"> Express (1 to 2 working days)</option>
                   <option value="pickUp">Pick Up (from Store)</option>
                   </select>
                    </div>
                 
                    
                        <button type='submit' className='btn'>Payment Info</button>
                    </div>
                    </div>
                
                </div>
            

        
    


   </form>

  )
 
}


export default OrderForm