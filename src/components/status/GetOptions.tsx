import { PriorityStatus, StatusId } from "@/types/types"
import { AlertCircle} from "lucide-react"
import { Badge } from "../ui/badge"

interface OptionTypes {
    priority: PriorityStatus
    status: StatusId
}

export const StatusBadge: React.FC<OptionTypes> = ({ priority, status, }) => {
    const getStatus = ( options: "open" | "in_progress" | "closed") => {
        const styles: Record<typeof options, string> = {
            open:  'bg-blue-100 text-blue-800 border-blue-200',
            in_progress: 'bg-green-100 text-green-800 border-green-200',
            closed: 'bg-gray-100 text-gray-800 border-gray-200'
        }
        return styles[options]
    }

    const getPriority = ( options: "high" | "normal" | "low") => {
        const styles: Record<typeof options, string> = {
            high: 'bg-red-100 text-red-800 border-red-200',
            normal: 'bg-orange-100 text-orange-800 border-orange-200',
            low: 'bg-yellow-100 text-yellow-800 border-yellow-200'
        }

        return styles[options]
    }

    return (
    <div className="px-6 flex gap-2 flex-wrap">
        <Badge className={getStatus(status)}>
            {status}
        </Badge>
        <Badge className={getPriority(priority)}>
            <AlertCircle className="w-3 h-3 mr-1" />
        {       priority}
        </Badge>
    </div>
    )
}