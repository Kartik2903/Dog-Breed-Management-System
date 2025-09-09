import axios from "axios"
const DogBreeds=async (term)=>{
    try{
    const response=await axios.get('https://dogapi.dog/api/v2/breeds')
    
    return response.data;
    }
    catch (error) {
        console.log('Error fetching details:', error.response?.data || error.message);
        if (error.response?.status === 403) {
            console.log('API Key issue: Please check your API key');
            
        }
        return []
    }   
}
export default DogBreeds