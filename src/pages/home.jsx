import React, { useState } from "react";
import "./home.css";

import collection from "../data/collection";
import style from "../data/style";
import products from "../data/product";

export default function Home() {

    const [selectedCollection, setSelectedCollection] = useState('All');
    const [selectedStyle, setSelectedStyle] = useState('All');

    const getName = (str) => str.replace(/\s*\(.+\)/, '').trim();

    const visibleProducts = products.filter(p => {
        const matchCollection = selectedCollection === 'All' ? true : p.category === selectedCollection;
        const matchStyle = selectedStyle === 'All' ? true : p.style === selectedStyle;
        return matchCollection && matchStyle;
    });

    return (
        <div className="home">

            <h1 className="title">Dresses</h1>

            <div className="top-bar">
                <p>View As</p>

                <p>36 products</p>

                <p>Price, low to high</p>
            </div>

            <div className="shop">

                <div className="sidebar">

                    <h3>COLLECTION</h3>

                    <p
                        className={selectedCollection === 'All' ? 'active' : ''}
                        onClick={() => setSelectedCollection('All')}
                    >All</p>

                    {collection.map((item, index) => {
                        const name = getName(item);
                        return (
                            <p
                                key={index}
                                className={selectedCollection === name ? 'active' : ''}
                                onClick={() => setSelectedCollection(name)}
                            >{item}</p>
                        )
                    })}

                    <hr />

                    <h3>STYLE</h3>

                    <p
                        className={selectedStyle === 'All' ? 'active' : ''}
                        onClick={() => setSelectedStyle('All')}
                    >All</p>

                    {style.map((item, index) => {
                        const name = getName(item);
                        return (
                            <p
                                key={index}
                                className={selectedStyle === name ? 'active' : ''}
                                onClick={() => setSelectedStyle(name)}
                            >{item}</p>
                        )
                    })}

                </div>

                <div className="products">

                    {visibleProducts.map((item) => (
                        <div className="card" key={item.id}>

                            <img src={item.image} alt="" />

                            <h2>{item.title}</h2>

                            <h4>{item.brand}</h4>

                            <h3>${item.price}</h3>

                        </div>
                    ))}

                </div>

            </div>

        </div>
    );
}