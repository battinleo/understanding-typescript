function process(value: unknown) {
    if (value && typeof(value) === 'object' && 'mesCouilles' in value && typeof value.mesCouilles === 'function') { // If no check : error
        value.mesCouilles();
    }
}

function process2(value: any) {
    value.mesCouilles();
}
