import json

with open('logs.json','r') as file:
    json_string =file.read().replace('\n','')

# Load the JSON string into a Python list of dictionaries
data = json.loads(json_string)
def convert_id_to_int(item):
    """
    Recursively converts all values with key 'id' to integers.
    """
    if isinstance(item, dict):
        for key, value in item.items():
            if key == 'id' and isinstance(value, str) and value.isdigit():
                item[key] = int(value)
            else:
                item[key] = convert_id_to_int(value)
    elif isinstance(item, list):
        for index, value in enumerate(item):
            item[index] = convert_id_to_int(value)
    return item

# Apply the function to the JSON data
converted_data = convert_id_to_int(data)

# Convert the cleaned dictionary back to a JSON string for display
cleaned_json = json.dumps(converted_data, indent=2)
print(cleaned_json)
with open('logs.json','w') as file:
    file.write(cleaned_json)
