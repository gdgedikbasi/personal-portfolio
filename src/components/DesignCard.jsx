function DesignCard({title,category,image}){
    return (
        <article className="design-card">
            <div className="design-card-image">
                <img src={image} alt={title}/>
            </div>

            <div className="design-card-info">
                <h3>{title}</h3>
                <span>{category}</span>
            </div>
        </article>
    );
}

export default DesignCard;