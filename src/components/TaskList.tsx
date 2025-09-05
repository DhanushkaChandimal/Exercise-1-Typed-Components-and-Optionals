import type React from "react";
import type { Task } from "../models/Task.model";

const TaskList: React.FC<Task> = (props) =>{
    return(
        <div>
            <h2>{props.name}</h2>
            <p>"id:"{props.id || "ID not given"}</p>
            <p>"status: "{props.status}</p>
        </div>
    )
}

export default TaskList;