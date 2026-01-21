/*
1. navigation to filter between different status 
*/ 

export default function  Header() {
    return (
    <header className="bg-blue-300/40 shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <h1 className="text-2xl font-bold text-gray-900">Task Manager</h1>
          <nav className="flex space-x-4">
            <li>Open</li>
            <li>In-Progress</li>
            <li>Closed</li>
            <li>Cre</li>
          </nav>
        </div>
      </div>
    </header>
    )
} 