import yaml

data = {'key1': 'value1', 'key2': [1, 2, 3],
        'key3': {'nested_key': 'nested_value'}}

with open('mainData.yaml', 'w') as file:
    yaml.safe_dump(data, file)
    
data2 = {'key1': 'val1',
         'key2' : 'val2',
         'key3' : 'val3'}

# yaml_string = yaml.safe_dump(data2)

print(yaml.dump(data, default_flow_style=True))




            
# Example usage
# my_instance = MyClass(input_data)    
    
        
        
        
    
    
        
        
