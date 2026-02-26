import { Link } from "react-router"
export default function UserList() {
    return (
        <>
            <div style={{ padding: '20px' }}>
                <h2>User list</h2>
                <div style={{ padding: '10px' }}>
                    <ul>
                        <li>
                            <Link to={"/user/detail/" + 1}>User 1</Link>

                        </li>
                        <li>
                            <Link to={"/user/detail/" + 2}>User 2</Link>

                        </li>
                        <li>
                            <Link to={"/user/detail/" + 3}>User 3</Link>

                        </li>
                        <li>
                            <Link to={"/user/detail/" + 4}>User 4</Link>

                        </li>
                    </ul>
                </div>
            </div>
        </>
    )
}