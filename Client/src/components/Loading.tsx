import { Loader2Icon } from "lucide-react"


const Loading = () => {
  return (
    <div className="w-full h-full grid place-items-center">
        <Loader2Icon className="animate animate-spin size-8 text-app-green"></Loader2Icon>
    </div>
  )
}

export default Loading
