import { Button, Collapse, Divider, RangeSlider } from "@mantine/core";
import { dropdownData } from "../../Data/JobData";
import MultiInput from "./MultiInput";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { updateFilter } from "../../Slices/FilterSlice";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";

const SearchBar = () => {
    const matches = useMediaQuery('(max-width: 475px)');
    const [expanded, { toggle }] = useDisclosure(false);
    const dispatch = useDispatch();
    const [value, setValue] = useState<[number, number]>([0, 300]);
    const handleChange = (event: any) => {
        dispatch(updateFilter({ salary: event }));
    }
    return (<div>
        <div className="flex justify-end">
        {matches&&<Button onClick={toggle} m="sm" radius="lg" className="align"
        variant="outline" color="bright-sun.4" autoContrast>
            {expanded?"Close":"Filters"}</Button>}
        </div>
        <Collapse expanded={(expanded || !matches)}>
        <div className="flex px-5 py-8 flex-wrap gap-4  items-start !text-mine-shaft-100">
            {
                dropdownData.map((item, index) => <><div key={index} className="w-[16%] 
        lg-mx:w-[23%] bs-mx:w-[30%] sm-mx:w-[48%]">
                    <MultiInput title={item.title} icon={item.icon} options={item.options} />
                </div>
                    <Divider className="sm-mx:hidden" mr="xs" size="xs" orientation="vertical" />
                </>)
            }
            <div className="w-[16%] lg-mx:w-[23%] bs-mx:w-[30%] sm-mx:w-[48%] text-sm
    text-mine-shaft-300 [&_.mantine-RangeSlider-label]:!translate-y-10">
                <div className="flex text-sm justify-between">
                    <div>Salary</div>
                    <div>&#8377;{value[0]} LPA- &#8377;{value[1]} LPA</div>
                </div>
                <RangeSlider color="bright-sun.4" size="xs" value={value} onChange={setValue}
                    onChangeEnd={handleChange}
                // labelTransitionProps={{
                //     transition: 'skew-down',
                //     duration: 150,
                //     timingFunction: 'linear',
                // }}    
                />
            </div>
        </div>
        </Collapse>
        </div>
    )
}
export default SearchBar;