import { useState } from "react"

export const GroceryList = () => {
    const initialState = ["Panko Bread Crumbs", "Mexican Coke"]
    const [list, setList] = useState(initialState)
    const [newItem, setNewItem] = useState("")
    const [currentUpdateIndex, setCurrentUpdateIndex] = useState("")
    const [updateItem, setUpdateItem] = useState("")

    const createListItem = () => {
        setList([...list, newItem])
        setNewItem("")
    }

    const deleteListItem = (index) => {
        setList(list.filter((item, i) => i !== index))
    }

    const selectItemForUpdate = (index) => {
        setCurrentUpdateIndex(index)
        setUpdateItem(list[index])
    }

    const cancelUpdate = () => {
        setCurrentUpdateIndex("")
        setUpdateItem("")
    }

    const updateListItem = (index) => {
        setList(list.map((item, i) => {
            if (i === index) {
                return updateItem
            }
            return item
        }))
        setCurrentUpdateIndex("")
    }

    return(
        <>
            <h1>My Groceries!!!</h1>
            <div style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px"
            }}>
                <label htmlFor="grocery-input">Input new groceries</label>
                <input
                    id="grocery-input"
                    value={newItem}
                    onChange={(e) => setNewItem(e.target.value)}
                />
                <button onClick={createListItem}>Add new grocery item</button>
            </div>
            {list.map((listItem, index) => (
                    <div style={{
                        display: "flex",
                        flexDirection: "row",
                        gap: "10px",
                    }} key={index}>
                        {currentUpdateIndex === index ?
                            <>
                                <input 
                                    value={updateItem}
                                    onChange={(e) => setUpdateItem(e.target.value)}
                                />
                                <button onClick={cancelUpdate}>
                                    Cancel
                                </button>
                                <button onClick={() => updateListItem(index)}>
                                    Update
                                </button>
                            </>
                            :
                            <>
                                <h2>{listItem}</h2>
                                <button onClick={() => deleteListItem(index)}>
                                    Remove
                                </button>
                                <button onClick={() => selectItemForUpdate(index)}>
                                    Update
                                </button>
                            </>
                        }
                    </div>
                ))
            }
        </>
    )
}