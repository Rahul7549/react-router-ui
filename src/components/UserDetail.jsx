import { useParams } from "react-router"

export default function UserDetail() {

    let {id}=useParams();
    console.log(id);
    

    return (
        <>
            <div style={{ padding: '20px' }}>
                <h2>User list</h2>
                <div style={{ padding: '10px' }}>
                    <h2>User Id:{id} </h2>
                </div>
            </div>
        </>
    )
}