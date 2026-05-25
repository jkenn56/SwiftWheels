import ViewOnlyTable from '../../components/ViewOnlyTable';
import { routesAPI } from '../../services/api';

const DriverRoutes = () => {
  const columns = [
    { key: 'r_id', label: 'ID' },
    { key: 'source', label: 'Source' },
    { key: 'destination', label: 'Destination' },
    { key: 'price', label: 'Price', render: (value) => `Ksh ${value?.toLocaleString()}` },
  ];

  return (
    <ViewOnlyTable
      api={routesAPI}
      columns={columns}
      title="Routes"
      description="View all available routes"
    />
  );
};

export default DriverRoutes;