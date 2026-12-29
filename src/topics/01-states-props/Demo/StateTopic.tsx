/*============
    STATES  
==============*/
// State is a built-in React mechanism used to store and manage data that can change during a component's lifecycle

import React, { useState } from "react";
import TableData from "./dataTable";

export interface Data{
    username: string,
    age: number,
    depertment: string
}

export default function StateTopic(){
    const [count, setCount ] = useState(0)
    const [input, setInput] = useState('')
    const dept = ['IT','Manager','HR']
    // Multiple fields
    const [formData, setFormData] = useState<Data>({
        username: '',
        age: 0,
        depertment: '',
    })
    const [data, setData] = useState<Data[]>([])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const {name,value} = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'age' ? Number(value) : value
        }))
        
    }

    const AddData = (e: any) => {
        e.preventDefault()
        console.log('Form Data : ', formData)
        setData(prev => [...prev,formData])

        setFormData({
        username: '',
        age: 0,
        depertment: '',
        })
    }

    const handleSumit = (e: any) => {
        e.preventDefault()
        console.log('Submited => ',input)
    }
    return(
        <>
        <h1 className="page-heading">State & Props</h1>

        <h2 className="subheading title">Counter</h2>
        <section className="flex">
            <div className="counter-box">

                <button 
                className="count-btn"
                onClick={() => setCount((count) => count + 1)}>Increment</button>


                <button 
                className="count-btn"
                onClick={() => setCount((count) => count - 1)}>Decrement</button>

                <button 
                className="count-btn"
                onClick={() => setCount((count) => count = 0 )}>Reset</button>

                <span className="counter">Count: {count}</span>

            </div>

            <div className="msg">
                {count < 0 ? <p className="red">Count is negative</p> : null }
                {count > 10 ? <p className="blue">Count getter than 10</p> : null}
            </div>
        </section> 

        <h3 className="subheading title">Single Form field</h3>
        <section className="form-section flex">
            <form onSubmit={handleSumit}>
                <input 
                type="text" 
                id="field"
                placeholder="Input Field"
                className="form-field"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                 />
                 <button className="form-btn">Submit</button>
            </form>
            <p>{input}</p>
        </section>

        <h4 className="subheading title">Form and table</h4>
        <section className="flex">
            <form onSubmit={AddData} >
                <input 
                name="username"
                type="text" 
                placeholder="User Name"
                value={formData.username}
                onChange={handleChange}
                />
                <input 
                name="age"
                type="number"
                placeholder="Age"
                value={formData.age}
                onChange={handleChange}
                />
                <select
                name="depertment"
                className="form-field"
                value={formData.depertment}
                onChange={handleChange}
                >
                    <option value="" disabled>Select Depertment</option>
                    {
                        dept.map((v,i) => (
                            <option key={i} value={v}>{v}</option>
                        ))
                    }
                </select>
                <button className="form-btn">Add</button>
            </form>
        </section>

        <TableData data={data} />
        </>
    )
}