const CategoryItems = ({items}) => {
    console.log({items});
    return (
        <div className="px-1 bg-blue-50 hover:bg-blue-300">
            {items.map(({card}) => (
                <div key={card?.info?.id}>
                    <h6>{card?.info?.name}</h6>
                </div>
            ))}

        </div>
    )
}

export default CategoryItems;