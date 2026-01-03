interface TaskProps {
    id : string;
    title : string;
    isDone : boolean;  
}

export default  function TaskCard({id, title , isDone } : TaskProps) {

    return (
        <div className="p-4 border rounded-lg shadow-sm mb-2 flex justify-between items-center">
            <span>{id}). {title}</span>
            {
                isDone ? 
                <span className="text-green-500 font-bold">Completed</span> :
                <span className="text-blue-500 font-bold">Pending</span>
            }
        </div>
    );
 }
