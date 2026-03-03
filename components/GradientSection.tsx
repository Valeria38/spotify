import { shuffle } from 'lodash'

const colors = [
    'from-indigo-500',
    'from-blue-500',
    'from-green-500',
    'from-red-500',
    'from-yellow-500',
    'from-pink-500',
    'from-purple-500',
]
function GradientSection() {
    const color = shuffle(colors).pop()

    return (
        <section
            className={`padding-8 flex h-80 items-end space-x-7 bg-gradient-to-b ${color} to-black text-white`}
        >
            {/* <img src="" alt="" /> */}
            <div></div>
        </section>
    )
}

export default GradientSection
