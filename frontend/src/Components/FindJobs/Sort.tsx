import { useState } from 'react';
import { ActionIcon, Combobox, useCombobox} from '@mantine/core';
import { IconAdjustments } from '@tabler/icons-react';
import { useDispatch } from 'react-redux';
import { updateSort } from '../../Slices/SortSlice';

const opt = ['Relevance', 'Most Recent', 'Salary: Low to High', 'Salary: High to low'];

const Sort=()=>{
  const dispatch=useDispatch();
  const [selectedItem, setSelectedItem] = useState<string | null>('Relevance');
  const combobox = useCombobox({
    onDropdownClose: () => combobox.resetSelectedOption(),
  });

  const options = opt.map((item) => (
    <Combobox.Option className='!text-xs' value={item} key={item}>
      {item}
    </Combobox.Option>
  ));

  return (
      <Combobox
        store={combobox}
        width={150}
        position="bottom-start"
        onOptionSubmit={(val) => {
          setSelectedItem(val);
          dispatch(updateSort(val));
          combobox.closeDropdown();
        }}
      >
        <Combobox.Target>
          <div onClick={()=>combobox.toggleDropdown()} className="cursor-pointer border border-bright-sun-400 
          flex gap-2 py-1 text-sm xs-mx:text-xs rounded-xl items-center xsm-mx:mt-2 xs-mx:px-1 xs-mx:py-0 pr-1">
            {selectedItem} <ActionIcon color="bright-sun.4" variant="transparent" aria-label="Settings">
            <IconAdjustments className="h-5 w-5 text-bright-sun-400"/>
            </ActionIcon></div>
        </Combobox.Target>

        <Combobox.Dropdown>
          <Combobox.Options>{options}</Combobox.Options>
        </Combobox.Dropdown>
      </Combobox>
  );
}
export default Sort;