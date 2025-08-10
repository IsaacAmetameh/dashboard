import React from 'react'

const AppCard = ({ image, title, description }) => {
    return (
        <div className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
                <img 
                src={image} 
                className="card-img-top card-image" 
                alt={title} 
                width={80}
                height={200}
                />
                <div className="card-body">
                    <h5 className="card-title">{title}</h5>
                    <p className="card-text">{description}</p>
                    <button className="btn btn-danger">VISIT</button>
                </div>
            </div>
        </div>
    );
};

export default AppCard;