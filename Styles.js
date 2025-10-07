import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#0e0d0dff',
        justifyContent: 'center',
    },

    comprar: {
        flex: 1,
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#ffffffff',
        justifyContent: 'center',
    },

    title: {
        color: '#0a0a0aff',
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
    },

    price: {
        fontSize: 18,
        color: '#ffffffff',
        marginBottom: 15,
        textAlign: 'center',
    },

    image: {
        width: '100%',
        height: 400,
        marginBottom: 20,
    },

    imageHome: {
        width: '100%',
        height: 500,
        marginTop: 30,
    },

    desc: {
        color: '#000000ff',
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 5,
    },

    button: {
        backgroundColor: '#007aff',
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 25,
        marginBottom: 15,
        marginTop: 30,
    },

    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
