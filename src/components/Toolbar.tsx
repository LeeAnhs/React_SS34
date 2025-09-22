import { Button, TextField } from '@mui/material';

import React from 'react';

interface ToolbarProps {
  onSearch: (keyword: string) => void;
  onSort: () => void;
}

const Toolbar: React.FC<ToolbarProps> = ({ onSearch, onSort }) => {
  const [keyword, setKeyword] = React.useState('');

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      marginBottom: '16px',
      alignItems: 'center'
    }}>
      <Button 
        variant="contained" 
        style={{ backgroundColor: '#1976d2', color: 'white' }}
      >
        THÊM MỚI SINH VIÊN
      </Button>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <TextField
          size="small"
          placeholder="Nguyễn"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          style={{ width: '200px' }}
        />
        <Button 
          variant="contained" 
          onClick={() => onSearch(keyword)}
          style={{ backgroundColor: '#1976d2', color: 'white' }}
        >
          TÌM KIẾM
        </Button>
        <Button 
          variant="outlined"
          onClick={onSort}
          style={{ color: '#1976d2', borderColor: '#1976d2' }}
        >
          SẮP XẾP
        </Button>
      </div>
    </div>
  );
};

export default Toolbar;
