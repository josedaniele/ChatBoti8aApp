import type { ChangeEvent } from 'react';
import type { UserSearchProps } from '../../../types/utilities';
import styles from "./UserSearch.module.css"; 


const UserSearch: React.FC<UserSearchProps> = ({ searchTerm, setSearchTerm, searchText ="Buscar" }) => {
  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setSearchTerm(event.target.value);
  };

  return (
    <div className={styles.userSearchContainer}>
      <input
        type="text"
        placeholder={searchText}
        value={searchTerm}
        onChange={handleSearchChange}
        className={styles.userSearchInput}
      />
    </div>
  );
};

export default UserSearch;
