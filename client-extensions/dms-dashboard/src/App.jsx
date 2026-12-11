import DashboardTable from './components/DashboardTable'
import './App.css'
import DocumentsByType from './components/DocumentsByType'
import DocumentsByStatus from './components/DocumentsByStatus'
import FolderCards from './components/FolderCards'

function App() {

 
    const currentPath = window.location.pathname;

    if (currentPath.includes('/folders')) {
        return <FolderCards />;
    }

    if (
    currentPath === '/web/dms' ||
    currentPath.includes('/dashboard')
) {
        return (
            <>
                <DashboardTable />

                <div className="row">
                    <div className="col-12 col-lg-6">
                        <DocumentsByType />
                    </div>

                    <div className="col-12 col-lg-6">
                        <DocumentsByStatus />
                    </div>
                </div>
            </>
        );
    }

    return <DashboardTable />;
}

export default App
