import ViewOnlyTable from '../../components/ViewOnlyTable';
import { busesAPI } from '../../services/api';

const DriverBuses = () => {
  const columns = [
    { key: 'bus_id', label: 'ID' },
    { key: 'plate_Number', label: 'Plate Number' },
    { key: 'total_Seat', label: 'Total Seats' },
  ];

  return (
    <ViewOnlyTable
      api={busesAPI}
      columns={columns}
      title="Buses"
      description="View all buses in the fleet"
    />
  );
};

export default DriverBuses;