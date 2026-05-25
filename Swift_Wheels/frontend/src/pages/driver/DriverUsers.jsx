import ViewOnlyTable from '../../components/ViewOnlyTable';
import { usersAPI } from '../../services/api';

const DriverUsers = () => {
  const columns = [
    { key: 'user_id', label: 'ID' },
    { key: 'full_name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    {
      key: 'role',
      label: 'Role',
      render: (value) => (
        <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded-full capitalize">
          {value?.replace('_', ' ')}
        </span>
      ),
    },
  ];

  return (
    <ViewOnlyTable
      api={usersAPI}
      columns={columns}
      title="Users"
      description="View all users in the system"
    />
  );
};

export default DriverUsers;