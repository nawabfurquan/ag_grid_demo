const randomNum = () => {
    return (
        Math.floor((Math.random() * 100) + 1)
    );
};

const randomString = (length = 5) => {
    let result = "";
    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    for (let i=0; i<length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

const createStaticLists = (size: number) => {
    const numbersList = new Float32Array(size);
    const stringsList = [];
    
    for (let i = 0; i < size; i++) {
        numbersList[i] = randomNum();
        stringsList.push(randomString());
    }
    
    return { numbersList, stringsList };
};

const { numbersList, stringsList } = createStaticLists(10000000);


export const createRowByIndex = (index: number) => {
    const numberIndex = index % numbersList.length;
    const stringIndex = index % stringsList.length;
    
    return {
        list1: numbersList[numberIndex],
        list2: stringsList[stringIndex]
    };
};